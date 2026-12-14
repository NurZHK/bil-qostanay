# Qostanay Bilim-Innovation Lyceum Website

Modern, multilingual official-style website for **Қостанай «Білім-Инновация» лицей-интернаты** (Kostanay BIL for gifted boys).

**Address:** Kobylandy batyr Ave. 31, Qostanay, Kazakhstan  
**Phone:** +7 (7142) 55-04-11  
**Instagram:** [@bil.qostanay](https://www.instagram.com/bil.qostanay/)  
**Network:** [bil.edu.kz](https://bil.edu.kz/)

## Features

- **4 languages:** Kazakh (KK), Russian (RU), English (EN), Turkish (TR)
- Dark theme with gold accents
- Responsive design (mobile-first)
- Sections: Home, About, Programs, Achievements, Admission, Teachers/Careers, Campus Life, Contact + Map
- Official admission flow (bilemtihan.kz)
- Teacher application / careers info
- Student achievements highlights
- Interactive map (Google Maps embed + 2GIS link)
- Smooth animations, counters, language switcher
- Ready for **GitHub Pages**

## Quick start

Open `index.html` in a browser, or serve locally:

```bash
# Python
python -m http.server 8080

# Node
npx serve .
```

## Deploy to GitHub Pages

1. Create a new repository (e.g. `bil-qostanay` or `qostbil`).
2. Push this folder as the root (or put files in `/docs`).
3. Settings → Pages → Source: Deploy from branch `main` / root (or `/docs`).
4. Your site will be at `https://<username>.github.io/<repo>/`.

```bash
git init
git add .
git commit -m "Initial: Qostanay BIL website"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

## Structure

```
bil-qostanay-website/
├── index.html
├── css/style.css
├── js/
│   ├── i18n.js      # Translations (KK/RU/EN/TR)
│   └── main.js      # Interactions
├── assets/
├── images/
└── README.md
```

## Customization

- Edit texts in `js/i18n.js`.
- Colors: CSS variables in `css/style.css` (`--gold`, `--bg-deep`, etc.).
- Add real logo: replace the `.logo-icon` text with an `<img>`.
- Update map coordinates / iframe if needed.
- Connect real email forms or CMS later if required.

## Sources & official info

- Network: [bil.edu.kz](https://bil.edu.kz/)
- Admissions platform: [bilemtihan.kz](https://bilemtihan.kz)
- School Instagram: [bil.qostanay](https://www.instagram.com/bil.qostanay/)
- 2GIS: [Лицей-интернат Білім-Инновация](https://2gis.kz/kostanaj/firm/70000001035018317)

---

Built for Bil Qostanay · Dark + Gold design · Multilingual · GitHub-ready
