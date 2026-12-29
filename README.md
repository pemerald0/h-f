# Hambazan Farhikhteh · Business Contact Website

A responsive, multilingual single-page company introduction and **informational contact directory**. Hosted as static HTML, CSS, and JavaScript on GitHub Pages.

## Homepage interactions

The homepage introduces the company with a short SVG logo animation and offers three conversation topics. The selected topic carries to the contact directory for reference; it stays in page memory and is never submitted or attached to any outbound link. The logo can be replayed; replay and motion automatically turn off for visitors using reduced motion.

## Contact directory — no backend needed

The Contact section displays the business name, telephone, office address, and business email. A named contact can be added optionally. It has **no contact form, SMTP integration, database, or message storage**. Valid phone/email/address details become direct `tel:`, `mailto:` and map links; other details are display-only.

The owner has not supplied a verified telephone number, office address, email or named contact. These are not invented. Until populated, each relevant field says that the detail is not yet published and its action link is hidden.

**To add the verified public information, edit `config.js` in GitHub**:

```js
window.HF_CONFIG = Object.freeze({
  email: "",         // Official public email address (optional)
  phone: "",         // Official public telephone number
  address: "",       // Full official office address
  contactPerson: ""  // Optional authorized contact person's name
});
```

Fill the actual details between quotes, commit, and GitHub Pages will automatically publish the update. Any field you leave blank remains clearly marked as unpublished. Don't add private or unapproved personal contact information.

## Files

- `index.html` — semantic page, company overview, read-only contact directory.
- `styles.css` — visual identity, responsive layout and animations.
- `script.js` — navigation, scroll/reveal animations and safe contact detail rendering.
- `config.js` — verified public contact details editable in one place.
- `DESIGN.md` — design decisions and accessibility notes.
- `.github/workflows/pages.yml` — auto-deploy from `main` to GitHub Pages.

## Preview locally

```bash
python3 -m http.server 8080
```

Open `http://localhost:8080`. Deploy by pushing to `main` with GitHub Pages configured to use GitHub Actions. The site URL is https://pemerald0.github.io/h-f/.

No third-party API keys, server endpoints, trackers, cookies, contact-message collection, or build tools are required. The brand image and OFL-licensed Vazirmatn files are hosted with the site. Other scripts use system font fallbacks. Reduced-motion preferences and visible keyboard focus are supported.

## Languages and localization

The site includes **English, Russian, Persian (Farsi), Simplified Chinese, German, Arabic, and Turkish (Türkiye)**. Use the globe-language selector in the header. The entire page and read-only contact directory update without reloading. Persian and Arabic use right-to-left layout; `?lang=ru`, `?lang=fa`, `?lang=zh`, `?lang=de`, `?lang=ar`, and `?lang=tr` are shareable localized links. The site defaults to the visitor's supported browser language or English. No language preference is sent to a server or stored in local storage.

Translations and accessibility strings are maintained together in `i18n.js`, while `config.js` stays the single source of truth for approved contact details. Company names, email addresses, international phone numbers, and the official address are not silently translated or reformatted.

The Persian interface uses the local Vazirmatn font. Its SIL Open Font License is in `assets/fonts/`. No external font services are requested. The full supplied brand lockup is in `assets/hambazan-brand.jpg`; the navigation reuses its emblem in a small frame.

Verification:** `node --check i18n.js`, `node --check script.js`; translation-key parity across all seven dictionaries. Check the real GitHub Pages site on desktop and mobile for final visual QA after deployment.
