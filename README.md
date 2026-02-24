# Web Tasarımı ve Programlama - Lab Çalışmaları

## Hakkında
Bu depo, Web Tasarımı ve Programlama dersi kapsamında gerçekleştirilen laboratuvar çalışmalarını içermektedir. Proje, Vite + React + TypeScript altyapısı üzerine inşa edilmiştir.

## Geliştirici
- **Ad Soyad:** [Yusuf Kurnaz]
- **Öğrenci No:** [Numaranız]

---

## 🚀 LAB-1: Ortam Kurulumu ve Git Akışı
- Modern web geliştirme ortamı (Node.js, npm, VS Code) kuruldu.
- Vite ile React + TypeScript projesi başlatıldı.
- Profesyonel Git iş akışı (Branching, Commit kuralları) uygulandı.

## ♿ LAB-2: Semantik HTML5 ve Erişilebilirlik
- **Semantik Yapı:** Sayfa `<header>`, `<nav>`, `<main>`, `<section>`, `<article>` ve `<footer>` etiketleri ile yapılandırıldı.
- **Erişilebilirlik (a11y):** 
  - "Ana içeriğe atla" (Skip link) bağlantısı eklendi.
  - Heading hiyerarşisi (`h1` -> `h2` -> `h3`) doğru bir şekilde kuruldu.
  - Tüm görsellere anlamlı `alt` metinleri eklendi.
  - ARIA öznitelikleri (`aria-label`, `role="alert"`) kullanıldı.
- **Form Yönetimi:** Erişilebilir `label` ilişkileri ve HTML5 doğrulamaları (required, minlength vb.) içeren iletişim formu eklendi.
- **SEO & Standartlar:** `<html lang="tr">` ayarı yapıldı ve semantik yapı ile SEO uyumu artırıldı.

---

### Ekran Görüntüleri
![Portfolyo Başlık ve Hakkımda](./screenshots/portfolio_header.png)
![İletişim Formu](./screenshots/portfolio_form.png)

## 🏆 Lighthouse Erişilebilirlik Doğrulaması
Bu proje, Chrome DevTools **Lighthouse** aracı ile test edilmiş ve **Erişilebilirlik (Accessibility)** kategorisinde **90+** puan hedefiyle geliştirilmiştir. 
- **Semantik HTML:** Tüm etiketler (`header`, `nav`, `main`, `section`, `footer`) amacına uygun kullanıldı.
- **Renk Kontrastı:** Metin ve arka plan kontrastı standartlara uygun.
- **Form Etiketleri:** Tüm form elemanları `label` ile ilişkilendirilmiş ve `aria-describedby` ile desteklenmiştir.

## Kurulum ve Çalıştırma

### Bağımlılıkları Yükle
```bash
npm install
```

### Projeyi Çalıştır
```bash
npm run dev
```
Uygulamayı tarayıcıda [http://localhost:5173](http://localhost:5173) adresinden görüntüleyebilirsiniz.
