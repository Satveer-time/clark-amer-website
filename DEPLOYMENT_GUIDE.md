# Website Deployment Guide - Clarks Amer Jaipur

## 🚀 Quick Deployment Options

### Option 1: Netlify Drop (सबसे आसान - 2 मिनट)

1. **Netlify Drop पर जाएं**: https://app.netlify.com/drop
2. **सभी files को drag & drop करें**:
   - `index.html`
   - `styles.css`
   - `script.js`
   - `images` folder (पूरा folder)
3. **Website automatically deploy हो जाएगी**
4. **आपको एक link मिलेगा**: `https://random-name.netlify.app`
5. **Custom domain add कर सकते हैं** (optional)

**Advantages**: 
- ✅ बिल्कुल free
- ✅ Instant deployment
- ✅ HTTPS automatically
- ✅ Fast CDN

---

### Option 2: GitHub Pages (Free & Professional)

#### Step 1: GitHub Account बनाएं
- https://github.com पर sign up करें

#### Step 2: Repository बनाएं
1. GitHub पर "New Repository" click करें
2. Name: `clarks-amer-website` (या कोई भी name)
3. Public select करें
4. "Create repository" click करें

#### Step 3: Files Upload करें
1. Repository page पर "uploading an existing file" click करें
2. सभी files drag & drop करें:
   - `index.html`
   - `styles.css`
   - `script.js`
   - `images` folder
3. "Commit changes" click करें

#### Step 4: GitHub Pages Enable करें
1. Repository में "Settings" tab पर जाएं
2. Left sidebar में "Pages" click करें
3. Source: "Deploy from a branch" select करें
4. Branch: `main` और folder: `/ (root)` select करें
5. "Save" click करें

#### Step 5: Website Link मिलेगा
- Link: `https://your-username.github.io/clarks-amer-website`
- 2-3 मिनट में live हो जाएगी

---

### Option 3: Vercel (Super Fast)

1. **Vercel पर जाएं**: https://vercel.com
2. **GitHub से sign in करें**
3. **"Add New Project" click करें**
4. **Repository select करें** (अगर GitHub में upload किया है)
   या **"Import" करके files upload करें**
5. **Deploy click करें**
6. **Link मिलेगा**: `https://clarks-amer.vercel.app`

---

## 📝 Important Notes

### Files Structure Check करें:
```
clark amer/
├── index.html
├── styles.css
├── script.js
├── images/
│   ├── clarks-logo.png
│   ├── hero-bg.jpg.webp
│   └── ... (सभी images)
└── README.md
```

### Image Paths Check करें:
- सभी images `images/` folder में होनी चाहिए
- HTML में paths सही होने चाहिए: `images/filename.webp`

---

## 🔗 Custom Domain (Optional)

अगर आपको अपना domain चाहिए (जैसे `clarksamerjaipur.com`):

1. **Domain खरीदें**: Namecheap, GoDaddy, या कहीं से
2. **Netlify/Vercel में domain add करें**
3. **DNS settings configure करें** (hosting provider guide देगा)

---

## ✅ Quick Checklist

- [ ] सभी files ready हैं
- [ ] Images folder में सभी images हैं
- [ ] कोई broken links नहीं हैं
- [ ] Website local में properly काम कर रही है
- [ ] Deployment platform choose किया है
- [ ] Website deploy की है
- [ ] Link test किया है

---

## 🆘 Help

अगर कोई problem आए:
1. Browser console check करें (F12)
2. Image paths verify करें
3. File names में spaces नहीं होने चाहिए
4. सभी files same folder में होनी चाहिए

---

## 📱 Share करने के लिए

Deploy होने के बाद:
- **Link share करें**: WhatsApp, Email, Social Media पर
- **QR Code बनाएं**: QR code generator use करें
- **Business card पर print करें**

---

**Best Option**: Netlify Drop - सबसे तेज़ और आसान! 🚀

