# Lunaris Loader - Auto-Update Application

Ứng dụng Loader chuyên nghiệp với tính năng tự động cập nhật, giao diện đẹp, hiện đại và tối ưu.

## ✨ Tính năng

- ✅ **Auto-Update**: Tự động kiểm tra và tải phiên bản mới
- ✅ **Giao diện đẹp**: UI/UX chuyên nghiệp, smooth, animations mượt mà
- ✅ **Frameless Window**: Custom title bar, có thể kéo thả
- ✅ **Progress Tracking**: Hiển thị tiến độ tải xuống chi tiết
- ✅ **One-Click Install**: Cài đặt đơn giản, không phức tạp
- ✅ **Cross-platform**: Hỗ trợ Windows, macOS, Linux

## 🚀 Cài đặt & Chạy

### 1. Cài đặt dependencies

```bash
cd lunaris-loader
npm install
```

### 2. Chạy ở chế độ development

```bash
npm start
```

### 3. Build file installer

```bash
# Build cho Windows
npm run build:win

# File output: dist/lunarissoftware-setup.exe
```

## 📦 Cấu hình Auto-Update

### Sử dụng GitHub Releases (Miễn phí - Khuyến nghị)

1. **Tạo GitHub Repository**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/your-username/lunaris-loader.git
   git push -u origin main
   ```

2. **Cập nhật package.json**
   ```json
   "build": {
     "publish": {
       "provider": "github",
       "owner": "your-github-username",
       "repo": "lunaris-loader"
     }
   }
   ```

3. **Tạo GitHub Token**
   - Vào: https://github.com/settings/tokens
   - Tạo token với quyền `repo`
   - Copy token

4. **Publish version mới**
   ```bash
   # Set token (Windows)
   set GH_TOKEN=your_github_token
   
   # Set token (macOS/Linux)
   export GH_TOKEN=your_github_token
   
   # Build và publish
   npm run publish
   ```

5. **Cập nhật version trong package.json**
   ```json
   {
     "version": "1.0.1"  // Tăng version
   }
   ```

### Sử dụng Server riêng

1. **Cấu hình trong package.json**
   ```json
   "build": {
     "publish": {
       "provider": "generic",
       "url": "https://your-server.com/updates/"
     }
   }
   ```

2. **Cấu trúc thư mục trên server**
   ```
   /updates/
   ├── latest.yml
   ├── lunarissoftware-setup-1.0.0.exe
   └── lunarissoftware-setup-1.0.1.exe
   ```

3. **File latest.yml**
   ```yaml
   version: 1.0.1
   files:
     - url: lunarissoftware-setup-1.0.1.exe
       sha512: [hash của file]
       size: 123456
   path: lunarissoftware-setup-1.0.1.exe
   sha512: [hash của file]
   releaseDate: '2024-01-15T10:00:00.000Z'
   ```

## 🎨 Tùy chỉnh giao diện

Mở file `src/renderer/styles.css` trong VS Code:

```css
:root {
    --primary: #667eea;        /* Màu chính */
    --secondary: #764ba2;      /* Màu phụ */
    --success: #48bb78;        /* Màu success */
    --warning: #ed8936;        /* Màu warning */
}
```

## 📝 Workflow cập nhật version mới

1. **Cập nhật code** (nếu có)
2. **Tăng version** trong `package.json`
3. **Build và publish**:
   ```bash
   npm run publish
   ```
4. **Tạo Release trên GitHub** (nếu dùng GitHub):
   - Vào repository → Releases → Create new release
   - Tag version: v1.0.1
   - Upload file .exe từ thư mục `dist/`
   - Publish release

5. **Khách hàng tự động nhận update**:
   - Mở app → Click "Kiểm tra cập nhật"
   - App tự động tải và cài đặt

## 🛠️ Debug

Uncomment dòng này trong `src/main.js` để mở DevTools:

```javascript
mainWindow.webContents.openDevTools();
```

## 📱 Tùy chỉnh Icon

1. Tạo icon 256x256px (format: .ico cho Windows)
2. Đặt vào `assets/icon.ico`
3. Build lại: `npm run build:win`

## 🔒 Code Signing (Tùy chọn)

Để tránh Windows SmartScreen warning:

```json
"build": {
  "win": {
    "certificateFile": "path/to/certificate.pfx",
    "certificatePassword": "your-password"
  }
}
```

## 📚 Cấu trúc Project

```
lunaris-loader/
├── src/
│   ├── main.js              # Main process
│   ├── preload.js           # Preload script
│   └── renderer/
│       ├── index.html       # UI
│       ├── styles.css       # Styles
│       └── renderer.js      # Renderer logic
├── assets/
│   └── icon.ico            # App icon
├── package.json            # Config
└── README.md
```

## 🤝 Support

Nếu có vấn đề, hãy tạo issue trên GitHub hoặc liên hệ: support@lunaris.com

## 📄 License

MIT License - Copyright (c) 2024 Lunaris Software

---

**Developed with ❤️ by Lunaris Team**
