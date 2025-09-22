# SynthraLab Web Sitesi

Statik, çok sayfalı (multi-page) Türkçe web sitesi.

## Yapı
- `index.html` — Ana sayfa
- `services.html` — Hizmetler
- `projects.html` — Projeler
- `about.html` — Hakkımızda
- `contact.html` — İletişim (mailto tabanlı gönderim)
- `styles.css`, `script.js`
- `assets/` — görseller (örn. `Custom Analytics Dashboard.png`, `og-cover.svg`, `wave.svg`)
- `favicon.svg`, `logo.png`
- SEO dosyaları: `robots.txt`, `sitemap.xml`, `404.html`
- PWA/manifest: `site.webmanifest`

## Öne Çıkanlar
- Tüm sayfalarda Open Graph/Twitter meta etiketleri
- `favicon.svg` ve `site.webmanifest`
- `assets/og-cover.svg` sosyal paylaşım görseli
- Erişilebilirlik: "İçeriğe atla" bağlantısı, görünür odak halkaları, Türkçe `aria-label` değerleri
- Performans: Proje görsellerinde `loading="lazy"`

## İletişim Formu
- Harici servis yok. Gönderimde `mailto:hello@synthralab.com` linki açılır.
- Basit anti-spam için honeypot (gizli `company` inputu) kullanılır.
- E‑posta adresinizi değiştirmek için: `script.js` içindeki `to` değişkenini güncelleyin.

## Proje Görsellerini Değiştirme
- Geçici Unsplash görselleri kullanılıyor. Kendi görsellerinizi `assets/projects/` altına ekleyin ve
  `index.html` ile `projects.html` dosyalarında ilgili `<img src="...">` yollarını güncelleyin.
- Sosyal paylaşım görseli için `assets/og-cover.svg` dosyasını kendi tasarımınızla değiştirebilirsiniz.

## Yayınlama
- Herhangi bir statik hosting ile çalışır (Netlify, Vercel, GitHub Pages vb.).
- `sitemap.xml` ve `robots.txt` kök dizinde hazır.

## Geliştirme Önerileri
- OG görselinin PNG/JPG sürümünü de eklemek (1200×630)
- Analitik (Plausible/GA4) eklemek
- Proje detay sayfalarını gerçek içerik ve görsellerle zenginleştirmek
- Services (3-card grid) + Process + Tech/Tools + FAQs
- Projects (2-column grid) + Case Study section
- About (Studio + Approach + Team)
- Contact (Form + Info + FAQs + Map placeholder)
- Footer
- Inter font, black/white + purple→cyan accent gradient

## Develop / Run
No build step is required. Open `index.html` directly in your browser, or any of the section pages.

For a better local experience with smooth routing to anchors and to avoid CORS restrictions for future assets, serve with a simple HTTP server:

- Python: `python3 -m http.server 5173`
- Node: `npx serve .`

Then open `http://localhost:5173` in your browser. Navigate via the header to `Services`, `Projects`, `About`, or `Contact` pages.

## Customize
- Colors: edit CSS variables in `styles.css` (`--accent-start`, `--accent-end`).
- Fonts: Update Google Fonts link in each HTML file to use Poppins instead of Inter if preferred.
- Logo: replace `logo.png` at project root (already referenced everywhere).
- Wave/visuals: update SVGs in `assets/`.
- Content: edit texts in each corresponding `*.html` page.

## Structure
```
/ (project root)
  index.html         # Home
  services.html      # Services (expanded)
  projects.html      # Projects (expanded)
  about.html         # About (expanded)
  contact.html       # Contact (expanded)
  styles.css         # Shared styles
  script.js          # Mobile nav + active link + form handler
  logo.png           # Brand logo (used site-wide)
  /assets
    logo.svg         # (legacy placeholder, not used)
    wave.svg         # Decorative wave (Home hero)
```

## License
© 2025 SynthraLab. All rights reserved.
