# Tamara Hair Studio – React

Orijinal site (üst klasördeki index.html / style.css / script.js) olduğu gibi duruyor.
Bu klasör, aynı sitenin React (Vite) sürümüdür; yazı tipi Open Sans.

## Çalıştırma

```bash
cd react
npm install
npm run dev      # http://localhost:5173
```

## Yayın için derleme

```bash
npm run build    # çıktı: react/dist
```

`dist` klasörünün içeriği sunucuya / GitHub Pages'e yüklenecek dosyalardır
(CNAME ve Google doğrulama dosyaları da içinde gelir).

## Yapı

- `src/App.jsx` – tüm sayfa (dil değiştirme, galeri modalı, randevu formu)
- `src/style.css` – orijinal CSS (sadece font satırı Open Sans yapıldı)
- `src/fonts.css` – Open Sans @font-face tanımları
- `src/assets/fonts/` – Open Sans font dosyaları (woff2)
- `public/` – resimler, videolar, CNAME, Google doğrulama dosyaları
