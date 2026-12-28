# Taha Yusuf Sarıbaş — Astro + TypeScript Data Science Portfolio (TR / EN)

Koyu temalı, editorial italik tipografiye sahip, Veri Bilimi ve Kantitatif Modelleme odaklı **Astro 5 + TypeScript** portföy sitesi.

## Dosya Yapısı
- `src/pages/index.astro` → Türkçe ana sayfa (`/`)
- `src/pages/en/index.astro` → İngilizce sayfa (`/en`)
- `src/data/portfolio.ts` → Tüm CV içerikleri ve GitHub/LinkedIn bağlantıları (tiplenmiş TypeScript)
- `src/components/PortfolioView.astro` → Tüm bölümler, etkileşimli sinyal grafiği ve proje mimari penceresi
- `src/layouts/BaseLayout.astro` → SEO, Google Fonts ve temel sayfa iskeleti
- `src/styles/global.css` → Koyu obsidyen tema ve italik tipografi kuralları

## Kurulum ve Çalıştırma
Sistemde **Node.js 18+ (LTS önerilir)** kurulu olmalıdır (`winget install OpenJS.NodeJS.LTS` veya [nodejs.org](https://nodejs.org)).

```bash
npm install
npm run dev
```

Tarayıcıda `http://localhost:4321` (TR) ve `http://localhost:4321/en` (EN) adreslerini açabilirsiniz.

## Yayına Alma (Build / Deploy)
```bash
npm run build
```
Üretilen `dist/` klasörünü doğrudan **Vercel**, **Netlify**, **Cloudflare Pages** veya **GitHub Pages** üzerinde ücretsiz yayınlayabilirsiniz.
