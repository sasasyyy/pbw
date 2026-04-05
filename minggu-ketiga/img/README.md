# Panduan Download Gambar untuk Portfolio

## Gambar yang Diperlukan

### 1. Woman with Flower Illustration (woman-with-flower.png)

Gunakan website gratis untuk mendapatkan ilustrasi:

- **Freepik** (freepik.com) - Cari: "woman with flower illustration"
- **Unsplash** (unsplash.com) - Cari: "woman flowers"
- **Pexels** (pexels.com) - Cari: "girl flower"
- **Pixabay** (pixabay.com) - Cari: "woman flower"

**Tips:**

- Pilih gambar dengan background transparan atau yang cocok dengan tema pink
- Format: PNG atau SVG (transparansi lebih baik)
- Ukuran: 400x500px optimal untuk desktop
- Simpan sebagai `woman-with-flower.png` di folder img/

---

### 2. Section Icons

Gunakan website icon gratis berikut:

#### a. About Icon (about-icon.png)

- **Flaticon** (flaticon.com) - Cari: "about icon" atau "user profile icon"
- **Icons8** (icons8.com) - Cari: "about"
- **Noun Project** (thenounproject.com) - Cari: "about"
- Gunakan ikon seperti: person, profile, atau user

#### b. Hobi Icon (hobi-icon.png)

- Cari: "hobby icon" atau "interests icon"
- Gunakan ikon seperti: heart, star, atau smiley

#### c. Pengalaman Icon (pengalaman-icon.png)

- Cari: "experience icon" atau "timeline icon"
- Gunakan ikon seperti: briefcase, chart, atau bookmark

#### d. Kontak Icon (kontak-icon.png)

- Cari: "contact icon" atau "communication icon"
- Gunakan ikon seperti: envelope, phone, atau message

**Tips untuk Icon:**

- Format: PNG dengan background transparan
- Ukuran: 40x40px (akan di-scale di CSS)
- Warna: Bisa custom atau gunakan warna yang cocok dengan tema pink
- Semua icon harus disimpan di folder img/

---

## Cara Download dari Freepik (Recommended)

1. Buka freepik.com
2. Cari "woman with flower" atau "female with flower illustration"
3. Filter: Pilih "PNG" atau "SVG"
4. Klik gambar yang diinginkan
5. Klik "Download" (gratis untuk pengguna baru)
6. Simplify jika perlu dengan online tool seperti removebg.com untuk background transparan
7. Rename file menjadi "woman-with-flower.png"
8. Simpan di folder minggu-ketiga/img/

---

## Cara Download Icon dari Flaticon

1. Buka flaticon.com
2. Cari "about icon" atau nama icon yang diinginkan
3. Klik icon, pilih download PNG
4. Ubah ukuran jika perlu (pilih 40x40px atau kecil)
5. Download dan rename sesuai nama yang dibutuhkan
6. Simpan di folder minggu-ketiga/img/

---

## Alternatif: Menggunakan Emoji atau Placeholder

Jika kesulitan download, Anda bisa sementara gunakan emoji di CSS:

```css
.section-icon::before {
  content: "📝";
  font-size: 40px;
}
```

Atau gunakan web SVG icon dari:

- **Bootstrap Icons** (icons.getbootstrap.com)
- **Material Icons** (fonts.google.com/icons)
- **Font Awesome** (fontawesome.com)

---

## File yang Perlu Disimpan di Folder img/

```
minggu-ketiga/
  ├── img/
  │   ├── woman-with-flower.png    (gambar utama home section)
  │   ├── about-icon.png            (icon untuk section about)
  │   ├── hobi-icon.png             (icon untuk section hobi)
  │   ├── pengalaman-icon.png       (icon untuk section pengalaman)
  │   └── kontak-icon.png           (icon untuk section kontak)
  ├── index.html
  ├── style.css
  └── README.md (file ini)
```

---

## Tips Desain

- **Warna Icon**: Gunakan pink (#ff69b4) atau dark pink (#ff1493) untuk konsistensi tema
- **Konsistensi**: Semua icon sebaiknya dari style yang sama (flat, outline, atau filled)
- **Ukuran**: Icon sebaiknya square ratio (1:1) untuk tampilan terbaik
- **Background**: Transparansi lebih baik daripada white background

---

Selamat download! 🎨✨
