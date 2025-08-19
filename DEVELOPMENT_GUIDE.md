# Development Guide - Team Wolf Registration Portal 🐺

## 🚀 Quick Start for Development

### 1. Initial Setup (One-time only)
```bash
# Clone your repo (when you push it)
git clone <your-repo-url>
cd new-registration-app

# Install dependencies
npm install
```

### 2. Start Development Server
```bash
# Start with auto-reload (recommended for development)
npm run dev

# Your app will be available at: http://localhost:3000
# Server automatically restarts when you change server.js
# Browser automatically refreshes when you change HTML/CSS/JS files
```

## 📝 **Development Workflow**

### Making Changes to Your Webpage

#### **Frontend Changes (HTML/CSS/JavaScript)**
1. Edit files in the `public/` folder:
   - `public/index.html` - Structure and content
   - `public/styles.css` - Styling and themes
   - `public/script.js` - Interactive features

2. **See changes instantly** - Just refresh your browser!

#### **Backend Changes (Server/API)**
1. Edit `server.js` for:
   - New API endpoints
   - Database changes
   - Server configuration

2. **Auto-restart** - nodemon automatically restarts the server

### 🎨 **Common Changes You Might Want to Make**

#### **1. Change Colors/Styling**
Edit `public/styles.css`:
```css
:root {
  --accent-primary: #your-color;  /* Change main theme color */
  --bg-primary: #your-bg-color;   /* Change background */
}
```

#### **2. Add New Pages/Sections**
1. Add new tab in `public/index.html`
2. Add corresponding CSS in `public/styles.css`
3. Add JavaScript functionality in `public/script.js`

#### **3. Modify Registration Form**
Edit the form in `public/index.html`:
```html
<!-- Add new fields -->
<div class="form-group">
    <label for="newfield">New Field</label>
    <input type="text" id="newfield" name="newfield">
</div>
```

#### **4. Change Text/Content**
Simply edit the HTML content in `public/index.html`

## 🔧 **Useful Development Commands**

```bash
# Development (auto-reload)
npm run dev

# Production mode (no auto-reload)
npm start

# Test Docker build (when ready)
npm run docker:build

# Run in Docker (when ready)
npm run docker:up

# Stop Docker
npm run docker:down

# View Docker logs
npm run docker:logs
```

## 🐛 **Debugging Tips**

### **Frontend Issues**
1. **Open browser developer tools** (F12)
2. Check the **Console** tab for JavaScript errors
3. Check the **Network** tab for API call issues

### **Backend Issues**
1. **Check terminal output** where you ran `npm run dev`
2. Look for error messages in red
3. Check if the server restarted properly

### **Database Issues**
1. Delete the database file: `rm database.db`
2. Restart the server: `npm run dev`
3. Fresh database will be created automatically

## 📁 **File Structure for Development**

```
new-registration-app/
├── public/                 ← Edit these for frontend changes
│   ├── index.html         ← Main webpage structure
│   ├── styles.css         ← All styling and themes
│   └── script.js          ← Interactive functionality
├── server.js              ← Edit for backend/API changes
├── package.json           ← Dependencies and scripts
├── database.db            ← Auto-created database (don't edit)
└── deploy/                ← Deployment files (don't touch during dev)
```

## 🎯 **Development Best Practices**

### **1. Make Small Changes**
- Change one thing at a time
- Test each change before moving to the next
- Use browser refresh to see changes

### **2. Use Browser Developer Tools**
- **F12** to open developer tools
- **Console** tab shows JavaScript errors
- **Elements** tab lets you inspect HTML/CSS
- **Network** tab shows API calls

### **3. Save Your Work Frequently**
```bash
# Save your changes to git
git add .
git commit -m "Describe what you changed"
git push origin main
```

### **4. Test Before Containerizing**
- Make sure everything works with `npm run dev`
- Test all features (registration, theme toggle, etc.)
- Only then move to Docker

## 🚢 **When You're Ready to Deploy**

### **Step 1: Final Testing**
```bash
# Test in development mode
npm run dev
# Test all features thoroughly
```

### **Step 2: Test Docker Build**
```bash
# Build and test Docker container
npm run docker:build
npm run docker:up
# Test at http://localhost:3000
npm run docker:down
```

### **Step 3: Push to Repository**
```bash
git add .
git commit -m "Final version ready for deployment"
git push origin main
```

### **Step 4: Deploy to EC2**
Follow the `DEPLOYMENT_GUIDE.md` instructions

## 🆘 **Common Issues and Solutions**

### **"Port 3000 already in use"**
```bash
# Kill any process using port 3000
sudo lsof -ti:3000 | xargs kill -9
# Or use a different port
PORT=3001 npm run dev
```

### **"Cannot find module"**
```bash
# Reinstall dependencies
rm -rf node_modules
npm install
```

### **"Database locked"**
```bash
# Stop the server (Ctrl+C)
# Delete database and restart
rm database.db
npm run dev
```

### **Changes not showing**
1. **Hard refresh** browser (Ctrl+F5 or Cmd+Shift+R)
2. **Clear browser cache**
3. **Check if file was saved**

## 💡 **Pro Tips**

1. **Keep the terminal open** - You'll see helpful error messages
2. **Use multiple browser tabs** - Test different features
3. **Make backups** - Copy working versions before big changes
4. **Read error messages** - They usually tell you exactly what's wrong
5. **Start simple** - Make small changes first, then bigger ones

---

**Happy coding! 🐺**

Need help? Check the error messages first, then ask for assistance!
