# Codex Brief — Web “Selamat Pulang Sayang”

## 1. Tujuan Project

Buat sebuah web statis romantis untuk menyambut pulang pacar yang sedang pergi main bersama teman-temannya di Bandung.

Web ini harus terasa:
- Hangat
- Manis
- Personal
- Elegan
- Tidak posesif
- Tidak membuat dia merasa bersalah karena pergi main
- Cocok dibuka dari HP melalui link

Tema emosional utama:

> “Bandung boleh jadi tempat kamu jalan-jalan, tapi pulangnya tetap ke tempat yang paling sayang sama kamu.”

Gunakan nama pacar sebagai variabel yang mudah diganti.

Default:
```js
const girlfriendName = "Maurren";
const nickname = "Uen";
```

Jika nama tidak ingin ditampilkan langsung, gunakan sapaan:
```js
const girlfriendName = "Sayang";
const nickname = "Sayang";
```

---

## 2. Output yang Diharapkan

Buat landing page web statis yang bisa langsung dijalankan di browser.

Struktur minimal:

```txt
/
├── index.html
├── style.css
├── script.js
└── assets/
    ├── photo-1.jpg        // optional placeholder
    ├── photo-2.jpg        // optional placeholder
    └── photo-3.jpg        // optional placeholder
```

Jika project existing menggunakan React/Next/Vite, adaptasikan menjadi komponen yang rapi, tetapi tetap pertahankan isi UI/UX dari brief ini.

---

## 3. Prinsip UI/UX

### 3.1 Mobile First

Target utama adalah dibuka dari HP, jadi desain harus optimal untuk layar kecil.

Prioritas:
- Lebar maksimal konten: 720px
- Centered layout
- Tap target nyaman
- Font mudah dibaca
- Animasi ringan
- Tidak terlalu banyak efek berat

### 3.2 Tone Desain

Nuansa visual:

- Romantic night
- Bandung trip
- Jalan pulang
- Warm homecoming
- Soft cinematic glow
- Elegant but simple

Hindari desain yang terlalu ramai, terlalu kekanak-kanakan, atau terlalu norak.

### 3.3 Tone Copywriting

Copywriting harus terasa seperti pacar yang tulus menunggu, bukan seperti orang yang curiga atau mengekang.

Gunakan kalimat seperti:
- “Aku senang kamu bisa ketawa dan jalan-jalan hari ini.”
- “Pulang pelan-pelan ya.”
- “Aku tunggu cerita kamu.”
- “Bandung boleh jadi tempat main, tapi aku tetap jadi tempat kamu pulang.”

Hindari kalimat seperti:
- “Jangan lupa siapa yang nunggu kamu.”
- “Aku cemburu kamu pergi.”
- “Cepat pulang.”
- “Kamu main terus sama teman-teman.”

---

## 4. Konsep Halaman

Nama halaman:

**“Selamat Pulang, Sayang”**

Subkonsep:

> A warm little page to welcome her home after a happy day in Bandung.

Halaman terdiri dari beberapa section:

1. Hero greeting
2. Route card Bandung → Pulang
3. Main romantic message
4. Memory / photo cards
5. Things waiting for you
6. Short love letter
7. CTA WhatsApp
8. Closing footer

---

## 5. Struktur UI Detail

### Section 1 — Hero Greeting

Tujuan:
Membuka web dengan kesan personal dan hangat.

Elemen:
- Small badge
- Big heading
- Subtitle
- Soft animated background

Content:

Badge:
```txt
for the girl coming home tonight
```

Heading:
```txt
Selamat Pulang, {nickname}
```

Subtitle:
```txt
Semoga Bandung hari ini bikin kamu banyak ketawa, banyak cerita, dan pulang dengan hati yang ringan.
Aku cuma mau bilang: hati-hati di jalan ya, aku tunggu kamu pulang.
```

Visual:
- Dark romantic gradient background
- Soft warm glow
- Floating small hearts or stars using pure CSS
- No excessive animation

---

### Section 2 — Route Card

Tujuan:
Menggambarkan perjalanan dari Bandung kembali ke rumah / ke orang yang menunggu.

Layout:
Card horizontal/vertical responsive.

Content:

Left card:
```txt
Dari
Bandung
```

Center:
```txt
♡
```

Right card:
```txt
Menuju
Pulang
```

Small caption:
```txt
Bukan cuma pulang ke kota, tapi pulang ke orang yang selalu senang dengar cerita kamu.
```

UX:
- Pada mobile, route bisa tetap 3 kolom kecil.
- Jika layar terlalu kecil, ubah ke vertical stack.

---

### Section 3 — Main Romantic Message

Tujuan:
Memberi pesan utama yang terasa dewasa, tenang, dan tulus.

Gunakan copy berikut:

```txt
Sayang,

Aku senang kamu bisa punya waktu buat main, ketawa, dan menikmati hari sama teman-teman kamu di Bandung.

Aku tahu kadang kamu juga butuh ruang buat senang-senang, ngobrol, dan jadi diri kamu sendiri. Dan aku suka melihat kamu bisa punya hari yang baik seperti itu.

Nanti kalau kamu sudah di jalan pulang, jangan buru-buru. Pulang pelan-pelan, kabarin kalau sempat, dan istirahat kalau capek.

Aku di sini bukan buat bikin kamu merasa harus cepat pulang.
Aku cuma mau jadi salah satu hal kecil yang bikin kamu merasa: “ternyata ada yang nunggu aku dengan sayang.”

Selamat pulang, sayang.
Aku tunggu cerita kamu.
```

Style:
- Card rounded
- Background glassmorphism subtle
- Text readable
- Use serif for emotional heading, sans-serif for body

---

### Section 4 — Memory / Photo Cards

Tujuan:
Menambahkan rasa personal tanpa membuat halaman terlalu berat.

Buat 3 cards.

Card 1:
Title:
```txt
Yang aku tunggu
```
Text:
```txt
Bukan cuma kamu pulang, tapi momen kamu cerita sambil ketawa kecil tentang hari ini.
```

Card 2:
Title:
```txt
Yang aku harap
```
Text:
```txt
Semoga perjalanan kamu aman, badan kamu nggak terlalu capek, dan hati kamu tetap hangat.
```

Card 3:
Title:
```txt
Yang aku simpan
```
Text:
```txt
Rasa sayang yang nggak harus ramai, tapi selalu ada.
```

Optional:
Jika ada foto di `/assets/photo-1.jpg`, tampilkan sebagai background card.
Jika tidak ada foto, gunakan gradient placeholder.

---

## 6. Section 5 — “Hal-Hal Kecil yang Nunggu Kamu”

Tujuan:
Memberi kesan cute dan intimate.

Buat checklist dengan icon kecil.

Items:

```txt
☑ cerita random kamu
☑ suara kamu bilang “aku udah pulang”
☑ kabar kalau kamu sudah sampai
☑ senyum kamu setelah hari yang panjang
☑ aku, yang masih sayang kamu seperti biasa
```

Interaction:
- Checklist items muncul satu per satu ketika discroll.
- Gunakan IntersectionObserver jika memungkinkan.
- Jika tidak, pakai CSS animation sederhana.

---

## 7. Section 6 — Short Love Letter

Tujuan:
Memberi bagian yang bisa dia baca lebih personal.

Tampilan:
- Card dengan judul
- Button “Buka surat kecil”
- Saat diklik, tampilkan isi surat dengan smooth expand / modal / accordion.

Button:
```txt
Buka surat kecil
```

Isi surat:

```txt
Aku nggak tahu hari ini kamu pulang jam berapa,
atau seberapa capek kamu setelah jalan-jalan.

Tapi aku tahu satu hal:
setiap kamu pulang, selalu ada bagian dari aku yang ikut tenang.

Terima kasih karena tetap jadi kamu.
Terima kasih karena masih jadi rumah yang aku pilih.
Dan semoga setelah hari yang panjang di Bandung,
kamu pulang dengan perasaan yang baik-baik saja.

Aku sayang kamu.
```

CTA kecil di bawah surat:
```txt
Kalau sudah sampai, kabarin aku ya.
```

---

## 8. Section 7 — WhatsApp CTA

Tujuan:
Membuat dia bisa langsung chat setelah membuka web.

Button utama:
```txt
Aku sudah pulang ❤️
```

Saat diklik:
Buka WhatsApp dengan prefilled text.

Text WhatsApp:
```txt
Aku sudah pulang. Makasih ya sudah nunggu aku 🥺❤️
```

Implementation:
- Buat variabel:
```js
const phoneNumber = "";
const whatsappText = "Aku sudah pulang. Makasih ya sudah nunggu aku 🥺❤️";
```

Jika `phoneNumber` kosong, button jangan error.
Behavior:
- Jika `phoneNumber` tersedia, buka:
```txt
https://wa.me/{phoneNumber}?text={encodedText}
```
- Jika kosong, fallback:
```txt
https://wa.me/?text={encodedText}
```

---

## 9. Section 8 — Footer

Content:
```txt
Dibuat bukan untuk meminta kamu cepat pulang,
tapi untuk menyambut kamu saat kamu akhirnya pulang.
```

Small line:
```txt
from someone who is happy to be your home.
```

---

## 10. Visual Design System

### Color Palette

Use CSS variables:

```css
:root {
  --bg-main: #130f1f;
  --bg-deep: #0d0914;
  --card: rgba(255, 255, 255, 0.08);
  --card-border: rgba(255, 255, 255, 0.14);
  --text-main: #fff7ef;
  --text-muted: rgba(255, 247, 239, 0.72);
  --text-soft: rgba(255, 247, 239, 0.54);
  --accent: #ffd59e;
  --accent-soft: #ffe7c4;
  --rose: #ff9fb8;
}
```

Background:
- Deep purple / black
- Warm gold glow
- Subtle rose accents

### Typography

Recommended:
```css
font-family body: Inter, Arial, sans-serif;
font-family heading: Georgia, "Times New Roman", serif;
```

If using Google Fonts is okay:
- Heading: Playfair Display
- Body: Inter

If avoiding external requests:
Use system fonts only.

### Border Radius

```css
--radius-lg: 28px;
--radius-md: 20px;
--radius-sm: 14px;
```

### Shadow

```css
box-shadow: 0 24px 80px rgba(0, 0, 0, 0.28);
```

---

## 11. Animation Guidelines

Keep animations soft and not distracting.

Required:
1. Hero text fade-up on load
2. Floating hearts/stars in background
3. Cards fade-up on scroll
4. Letter expands smoothly
5. CTA button has subtle glow/pulse

Avoid:
- Fast blinking
- Excessive parallax
- Heavy 3D animation
- Autoplay music by default

Optional:
Add small music toggle, but do not autoplay. Browser often blocks autoplay anyway.

---

## 12. Interaction Details

### Letter Toggle

Button:
- Initial text: `Buka surat kecil`
- After opened: `Tutup surat kecil`

Behavior:
- Toggle class `.open`
- Smooth height transition or simple display with opacity

### Scroll Reveal

Use JavaScript:

```js
const revealEls = document.querySelectorAll("[data-reveal]");

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
    }
  });
}, { threshold: 0.15 });

revealEls.forEach((el) => observer.observe(el));
```

CSS:
```css
[data-reveal] {
  opacity: 0;
  transform: translateY(18px);
  transition: opacity 700ms ease, transform 700ms ease;
}

[data-reveal].is-visible {
  opacity: 1;
  transform: translateY(0);
}
```

---

## 13. Accessibility

Pastikan:
- Kontras teks cukup
- Button punya aria-label
- Font minimal 15px untuk body
- Tidak hanya mengandalkan warna untuk informasi
- Animasi tidak terlalu agresif
- Link WhatsApp bisa dibuka dengan keyboard
- Gunakan semantic HTML: `main`, `section`, `footer`, `button`

Respect reduced motion:

```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation: none !important;
    transition: none !important;
    scroll-behavior: auto !important;
  }
}
```

---

## 14. SEO / Metadata

Tambahkan metadata:

```html
<title>Selamat Pulang Sayang</title>
<meta name="description" content="Sebuah halaman kecil untuk menyambut kamu pulang dengan hangat." />
<meta property="og:title" content="Selamat Pulang Sayang" />
<meta property="og:description" content="Ada yang nunggu kamu pulang dengan sayang." />
<meta property="og:type" content="website" />
```

Optional:
Jika ada image preview:
```html
<meta property="og:image" content="/assets/cover.jpg" />
```

---

## 15. Technical Requirements

- Web harus tetap berjalan tanpa backend.
- Jangan gunakan database.
- Jangan gunakan library berat jika tidak perlu.
- Boleh pakai vanilla HTML/CSS/JS.
- Boleh adaptasi ke React/Next jika project existing sudah menggunakan itu.
- Semua teks utama harus mudah diganti dari satu tempat di `script.js`.
- Pastikan responsive untuk:
  - 360px mobile
  - 390px mobile
  - 768px tablet
  - 1024px desktop

---

## 16. Suggested JavaScript Config

Buat config di bagian atas `script.js`:

```js
const CONFIG = {
  girlfriendName: "Maurren",
  nickname: "Uen",
  fromCity: "Bandung",
  toPlace: "Pulang",
  phoneNumber: "",
  whatsappText: "Aku sudah pulang. Makasih ya sudah nunggu aku 🥺❤️",
  targetDate: "" // optional, contoh: "2026-07-05T22:00:00+07:00"
};
```

Gunakan config ini untuk mengisi text di halaman.

Jika `targetDate` diisi, tampilkan countdown sederhana.
Jika kosong, sembunyikan countdown.

---

## 17. Optional Countdown

Jika ingin ada countdown “perkiraan kamu pulang”:

Label:
```txt
Perkiraan sampai
```

Unit:
- Hari
- Jam
- Menit
- Detik

Jika waktu sudah lewat:
```txt
Semoga kamu sudah sampai dengan aman.
```

Important:
Countdown optional. Jangan jadikan fokus utama, agar tidak terasa seperti menuntut dia pulang cepat.

---

## 18. Copywriting Final yang Dipakai

Gunakan copy ini sebagai default di halaman.

### Hero

```txt
Selamat Pulang, Uen

Semoga Bandung hari ini bikin kamu banyak ketawa, banyak cerita, dan pulang dengan hati yang ringan.
Aku cuma mau bilang: hati-hati di jalan ya, aku tunggu kamu pulang.
```

### Route Caption

```txt
Bukan cuma pulang ke kota, tapi pulang ke orang yang selalu senang dengar cerita kamu.
```

### Main Letter

```txt
Sayang,

Aku senang kamu bisa punya waktu buat main, ketawa, dan menikmati hari sama teman-teman kamu di Bandung.

Aku tahu kadang kamu juga butuh ruang buat senang-senang, ngobrol, dan jadi diri kamu sendiri. Dan aku suka melihat kamu bisa punya hari yang baik seperti itu.

Nanti kalau kamu sudah di jalan pulang, jangan buru-buru. Pulang pelan-pelan, kabarin kalau sempat, dan istirahat kalau capek.

Aku di sini bukan buat bikin kamu merasa harus cepat pulang.
Aku cuma mau jadi salah satu hal kecil yang bikin kamu merasa: “ternyata ada yang nunggu aku dengan sayang.”

Selamat pulang, sayang.
Aku tunggu cerita kamu.
```

### Hidden Letter

```txt
Aku nggak tahu hari ini kamu pulang jam berapa,
atau seberapa capek kamu setelah jalan-jalan.

Tapi aku tahu satu hal:
setiap kamu pulang, selalu ada bagian dari aku yang ikut tenang.

Terima kasih karena tetap jadi kamu.
Terima kasih karena masih jadi rumah yang aku pilih.
Dan semoga setelah hari yang panjang di Bandung,
kamu pulang dengan perasaan yang baik-baik saja.

Aku sayang kamu.
```

### Footer

```txt
Dibuat bukan untuk meminta kamu cepat pulang,
tapi untuk menyambut kamu saat kamu akhirnya pulang.

from someone who is happy to be your home.
```

---

## 19. Acceptance Criteria

Implementasi dianggap selesai jika:

- Halaman bisa dibuka langsung via browser.
- Desain mobile terlihat rapi.
- Tidak ada horizontal overflow.
- Semua section tampil sesuai brief.
- Letter toggle berfungsi.
- WhatsApp CTA berfungsi walaupun nomor kosong.
- Animasi scroll reveal berfungsi.
- Jika JavaScript gagal, konten utama masih tetap terbaca.
- Tidak ada copywriting yang terdengar posesif/mengekang.
- Kode bersih dan mudah diedit.

---

## 20. Final Instruction for Codex

Build the static romantic landing page based on this brief.

Prioritize:
1. Emotional warmth
2. Mobile-first layout
3. Clean elegant UI
4. Easy-to-edit content config
5. Lightweight vanilla implementation

Do not overcomplicate the project.
The result should feel like a personal digital welcome-home card.
