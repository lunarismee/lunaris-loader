# Hướng dẫn Deploy Auto-Update lên Server Riêng

## Phương án 1: Sử dụng GitHub Releases (Miễn phí - Khuyến nghị)

### Ưu điểm:
- Hoàn toàn miễn phí
- Băng thông unlimited
- Tự động hosting
- Dễ quản lý versions

### Cách setup:

1. **Tạo repository trên GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/USERNAME/lunaris-loader.git
   git push -u origin main
   ```

2. **Lấy GitHub Token**
   - Vào: https://github.com/settings/tokens
   - Click "Generate new token (classic)"
   - Chọn scope: `repo` (full control)
   - Copy token

3. **Cấu hình publish trong package.json**
   ```json
   "build": {
     "publish": {
       "provider": "github",
       "owner": "USERNAME",
       "repo": "lunaris-loader",
       "private": false
     }
   }
   ```

4. **Build và publish**
   ```bash
   # Windows
   set GH_TOKEN=ghp_xxxxxxxxxxxx
   npm run publish
   
   # macOS/Linux
   export GH_TOKEN=ghp_xxxxxxxxxxxx
   npm run publish
   ```

5. **Kiểm tra Release**
   - Vào: https://github.com/USERNAME/lunaris-loader/releases
   - Sẽ thấy release mới với file .exe

---

## Phương án 2: Server Riêng (VPS/Hosting)

### Yêu cầu:
- VPS hoặc hosting có hỗ trợ static files
- Domain/subdomain (vd: updates.lunarissoftware.com)

### Bước 1: Chuẩn bị Server

#### Option A: Nginx
```nginx
server {
    listen 80;
    server_name updates.lunarissoftware.com;
    
    root /var/www/updates;
    
    location / {
        autoindex on;
        add_header Access-Control-Allow-Origin *;
    }
    
    location ~ \.(yml|exe)$ {
        add_header Access-Control-Allow-Origin *;
        add_header Cache-Control "no-cache, no-store, must-revalidate";
    }
}
```

#### Option B: Apache (.htaccess)
```apache
Options +Indexes
Header set Access-Control-Allow-Origin "*"

<FilesMatch "\.(yml|exe)$">
    Header set Cache-Control "no-cache, no-store, must-revalidate"
</FilesMatch>
```

### Bước 2: Cấu hình package.json
```json
"build": {
  "publish": {
    "provider": "generic",
    "url": "https://updates.lunarissoftware.com/"
  }
}
```

### Bước 3: Upload Files
Cấu trúc thư mục trên server:
```
/var/www/updates/
├── latest.yml
├── lunarissoftware-setup-1.0.0.exe
└── lunarissoftware-setup-1.0.1.exe
```

### Bước 4: Tạo latest.yml
```yaml
version: 1.0.1
files:
  - url: lunarissoftware-setup-1.0.1.exe
    sha512: RzN/Xqkb... (hash SHA512)
    size: 85678901
path: lunarissoftware-setup-1.0.1.exe
sha512: RzN/Xqkb... (hash SHA512)
releaseDate: '2024-01-15T10:00:00.000Z'
```

**Cách tạo SHA512 hash:**
```bash
# Windows (PowerShell)
Get-FileHash -Algorithm SHA512 lunarissoftware-setup-1.0.1.exe | Select-Object -ExpandProperty Hash

# macOS/Linux
shasum -a 512 lunarissoftware-setup-1.0.1.exe
```

---

## Phương án 3: Cloudflare R2 (Giống AWS S3 nhưng miễn phí)

### Setup:

1. **Tạo R2 bucket**
   - Vào Cloudflare Dashboard
   - R2 → Create bucket → "lunaris-updates"

2. **Cấu hình Public Access**
   - Settings → Allow public access
   - Lấy public URL: https://pub-xxx.r2.dev

3. **Cấu hình package.json**
   ```json
   "build": {
     "publish": {
       "provider": "generic",
       "url": "https://pub-xxx.r2.dev/"
     }
   }
   ```

4. **Upload files**
   - Upload .exe và latest.yml vào bucket

---

## Script Tự Động Upload (cho Server Riêng)

Tạo file `upload-update.js`:

```javascript
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { exec } = require('child_process');

const version = require('./package.json').version;
const filename = `lunarissoftware-setup-${version}.exe`;
const filepath = path.join(__dirname, 'dist', filename);

// Tính SHA512
const hash = crypto.createHash('sha512');
const fileBuffer = fs.readFileSync(filepath);
hash.update(fileBuffer);
const sha512 = hash.digest('base64');

// Tạo latest.yml
const yamlContent = `version: ${version}
files:
  - url: ${filename}
    sha512: ${sha512}
    size: ${fs.statSync(filepath).size}
path: ${filename}
sha512: ${sha512}
releaseDate: '${new Date().toISOString()}'
`;

fs.writeFileSync('latest.yml', yamlContent);

// Upload lên server qua SCP/FTP
// Thay đổi theo server của bạn
const serverPath = 'user@server.com:/var/www/updates/';

console.log('Uploading to server...');
exec(`scp ${filepath} ${serverPath}`, (err) => {
    if (err) {
        console.error('Upload file failed:', err);
        return;
    }
    
    exec(`scp latest.yml ${serverPath}`, (err2) => {
        if (err2) {
            console.error('Upload latest.yml failed:', err2);
            return;
        }
        console.log('✅ Upload successful!');
    });
});
```

Thêm vào package.json:
```json
"scripts": {
  "upload": "node upload-update.js"
}
```

Chạy: `npm run upload`

---

## So sánh các phương án

| Phương án | Chi phí | Băng thông | Độ khó | Khuyến nghị |
|-----------|---------|-----------|---------|-------------|
| GitHub Releases | Miễn phí | Unlimited | Dễ | ⭐⭐⭐⭐⭐ |
| VPS/Hosting | $5-20/tháng | Giới hạn | Trung bình | ⭐⭐⭐ |
| Cloudflare R2 | Miễn phí | 10GB/tháng | Trung bình | ⭐⭐⭐⭐ |
| AWS S3 | Theo dung lượng | Tính phí | Phức tạp | ⭐⭐ |

---

## Khuyến nghị

**Cho người mới bắt đầu:** Dùng GitHub Releases
- Setup nhanh nhất
- Miễn phí hoàn toàn
- Không giới hạn

**Cho công ty/doanh nghiệp:** Server riêng hoặc Cloudflare R2
- Kiểm soát hoàn toàn
- Custom domain
- Bảo mật tốt hơn
