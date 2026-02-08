# Hướng dẫn Chỉnh sửa với Visual Studio Code

## 🎨 Cách chỉnh sửa giao diện

### 1. Mở project trong VS Code
```bash
cd lunaris-loader
code .
```

### 2. Cài đặt Extensions hữu ích
- **Live Server**: Preview HTML realtime
- **Color Highlight**: Hiển thị màu sắc
- **Auto Rename Tag**: Tự động đổi tên tag
- **Prettier**: Format code đẹp

---

## 📝 Các file chính cần biết

### `src/renderer/styles.css` - Chỉnh sửa giao diện

#### Đổi màu sắc
```css
:root {
    --primary: #667eea;        /* Màu chủ đạo */
    --secondary: #764ba2;      /* Màu phụ */
    --success: #48bb78;        /* Màu thành công */
    --warning: #ed8936;        /* Màu cảnh báo */
}
```

**Ví dụ:** Đổi sang màu xanh dương
```css
:root {
    --primary: #3b82f6;
    --secondary: #1e40af;
}
```

#### Đổi font chữ
```css
body {
    font-family: 'Arial', sans-serif;  /* Đổi font */
}
```

#### Thay đổi kích thước
```css
h1 {
    font-size: 40px;  /* Tăng size title */
}

.btn {
    padding: 16px 30px;  /* Nút to hơn */
}
```

---

### `src/renderer/index.html` - Chỉnh sửa nội dung

#### Đổi tên app
```html
<h1>Lunaris Software</h1>
<!-- Đổi thành -->
<h1>Tên App Của Bạn</h1>
```

#### Đổi subtitle
```html
<p class="subtitle">Chuyên nghiệp • Hiện đại • Tối ưu</p>
<!-- Đổi thành -->
<p class="subtitle">Slogan của bạn</p>
```

#### Đổi text nút
```html
<button class="btn btn-primary" id="check-btn">
    Kiểm tra cập nhật
</button>
<!-- Đổi thành -->
<button class="btn btn-primary" id="check-btn">
    Check Updates
</button>
```

---

### `src/renderer/renderer.js` - Chỉnh sửa chức năng

#### Đổi thông báo
```javascript
function updateStatus(type, message) {
    // Tìm dòng này
    text.textContent = message;
    
    // Có thể thêm logic tùy chỉnh
    if (type === 'success') {
        text.textContent = '✅ ' + message;
    }
}
```

---

### `package.json` - Thông tin app

#### Đổi tên installer
```json
"build": {
    "win": {
        "artifactName": "ten-app-setup.exe"  // Đổi tên file
    }
}
```

#### Đổi tên hiển thị
```json
{
    "name": "ten-app",
    "productName": "Tên App Hiển Thị",
    "description": "Mô tả app của bạn"
}
```

---

## 🚀 Workflow làm việc với VS Code

### 1. Mở Terminal trong VS Code
**Ctrl + `** (backtick) hoặc **View → Terminal**

### 2. Chạy dev mode
```bash
npm start
```
App sẽ mở, bạn có thể test ngay

### 3. Chỉnh sửa code
- Mở file cần sửa ở sidebar bên trái
- Chỉnh sửa
- **Ctrl + S** để save
- Reload app để xem thay đổi (**Ctrl + R** trong app)

### 4. Build khi hoàn thành
```bash
npm run build:win
```

---

## 🎯 Các chỉnh sửa phổ biến

### 1. Thêm logo riêng

**Bước 1:** Tạo file SVG logo trong `index.html`
```html
<div class="logo-circle">
    <img src="../assets/logo.png" width="60" alt="Logo">
</div>
```

**Bước 2:** Thêm file logo vào `assets/logo.png`

### 2. Thay đổi animation tốc độ
```css
/* Trong styles.css */
.card:hover {
    transition: all 0.3s ease;  /* Đổi 0.3s thành 0.5s cho chậm hơn */
}
```

### 3. Ẩn/hiện các phần
```css
/* Ẩn footer */
.footer {
    display: none;
}

/* Ẩn version badge */
.version-badge {
    display: none;
}
```

### 4. Đổi kích thước cửa sổ mặc định
```javascript
// Trong src/main.js
function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1000,    // Đổi từ 800
    height: 700,    // Đổi từ 600
    // ...
  });
}
```

### 5. Thêm nút mới
```html
<!-- Trong index.html -->
<div class="button-group">
    <button class="btn btn-primary" id="custom-btn">
        <svg>...</svg>
        Nút mới
    </button>
</div>
```

```javascript
// Trong renderer.js
const customBtn = document.getElementById('custom-btn');
customBtn.addEventListener('click', () => {
    console.log('Nút được click!');
    // Thêm logic tùy chỉnh
});
```

---

## 🔍 Debug

### Mở DevTools trong app
```javascript
// Trong src/main.js, uncomment dòng này:
mainWindow.webContents.openDevTools();
```

### Xem Console logs
- Mở DevTools (**F12** trong app)
- Tab Console để xem logs
- Tab Elements để inspect UI

### Live reload
```bash
# Cài nodemon
npm install -g nodemon

# Chạy với auto-reload
nodemon --exec npm start
```

---

## 🎨 Themes mẫu

### Theme 1: Dark Blue
```css
:root {
    --primary: #3b82f6;
    --secondary: #1e40af;
    --bg-dark: #0f172a;
    --bg-card: #1e293b;
}
```

### Theme 2: Purple
```css
:root {
    --primary: #a855f7;
    --secondary: #7c3aed;
    --bg-dark: #1e1b4b;
    --bg-card: #312e81;
}
```

### Theme 3: Green
```css
:root {
    --primary: #10b981;
    --secondary: #059669;
    --bg-dark: #064e3b;
    --bg-card: #065f46;
}
```

### Theme 4: Red/Orange
```css
:root {
    --primary: #f97316;
    --secondary: #ea580c;
    --bg-dark: #7c2d12;
    --bg-card: #9a3412;
}
```

---

## 📋 Checklist trước khi build

- [ ] Đã test app chạy OK
- [ ] Đã thay đổi version trong `package.json`
- [ ] Đã update icon nếu cần
- [ ] Đã thay đổi tên app/installer
- [ ] Đã cấu hình publish URL
- [ ] Code đã format đẹp (**Shift + Alt + F**)

---

## 💡 Tips

### Format code tự động
1. Cài extension **Prettier**
2. **Shift + Alt + F** để format
3. Hoặc setting auto format on save:
   ```json
   // settings.json
   {
       "editor.formatOnSave": true
   }
   ```

### Find & Replace nhanh
- **Ctrl + F**: Tìm trong file hiện tại
- **Ctrl + H**: Find & Replace
- **Ctrl + Shift + F**: Tìm trong toàn project

### Multiple cursors
- **Alt + Click**: Thêm cursor
- **Ctrl + Alt + Up/Down**: Thêm cursor trên/dưới
- Hữu ích khi sửa nhiều dòng giống nhau

---

## 🆘 Troubleshooting

### App không chạy
```bash
# Xóa node_modules và cài lại
rm -rf node_modules
npm install
npm start
```

### Build lỗi
```bash
# Clear cache
npm run build -- --clean
```

### CSS không update
- Clear app cache: Delete folder `%AppData%/lunaris-loader`
- Hard reload: **Ctrl + Shift + R** trong app

---

**Happy Coding! 🚀**
