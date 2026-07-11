# Nrityanjali — The Dance Culture
## Website Editing Guide

---

### How to make common changes

Open `index.html` in any text editor (Notepad works fine). Use Ctrl+F to search for the text you want to change.

---

### 1. Update batch dates or admission info
Search for: `Admissions Open` or `New batches`
Edit the text directly around those sections.

---

### 2. Add a photo to the gallery
1. Copy the new image into the `images/` folder
2. Open `index.html`, scroll to the `GALLERY DATA` section (search for `GALLERY DATA`)
3. Add the filename to the relevant array. Example:
```
images: [
  "images/arangetram-1.png",
  "images/arangetram-2.jpg",
  "images/your-new-photo.jpg"   ← add here
]
```

---

### 3. Remove a photo from the gallery
Delete the line with that filename from the array. Done.

---

### 4. Change phone number
Search for `83693 15481` — appears in a few places. Replace all instances.

---

### 5. Change branch address
Search for `Sector 10` or `Sector 20` and edit the address lines.

---

### Folder structure
```
nrityanjali-site/
  index.html        ← the entire website (one file)
  logo.png          ← the logo
  images/           ← all photos
    hero.jpg
    guru-portrait.jpg
    about.jpg
    curriculum.jpg
    arangetram-1.png ... arangetram-5.jpg
    performance-1.jpg ... performance-4.jpg
    annual-1.jpg ... annual-5.jpg
```

---

### Hosting on GitHub Pages (free)
1. Upload this entire folder to your GitHub repo (Rohu711/Nirtyanjali)
2. Go to repo Settings → Pages → Source: main branch → / (root)
3. Site will be live at `https://rohu711.github.io/Nirtyanjali/`
