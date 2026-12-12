// Scroll to section
function scrollToSection(id) {
    document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
}

// Mobile menu
const menuToggle = document.getElementById("menuToggle");
const menuList = document.getElementById("menuList");

menuToggle.onclick = () => {
    menuList.classList.toggle("show");
};

// Image data
const ekskuls = [
    { img: "assets/img/silat.jpg", name: "Silat" },
    { img: "assets/img/pramuka.jpg", name: "Pramuka" },
    { img: "assets/img/renang.jpg", name: "Renang" },
    { img: "assets/img/pelantikandokter.jpg", name: "Dokter Kecil" },
    { img: "assets/img/futsal.jpg", name: "Futsal" },
    { img: "assets/img/marawis.jpg", name: "Marawis" }
];


const galeriItems = [
    "assets/img/guru.jpg",
    "assets/img/pelantikandokter.jpg",
    "assets/img/juarasilat.jpg",
    "assets/img/polis.jpg",
    "assets/img/latihan.jpg",
    "assets/img/belajar.jpg",
    "assets/img/studytour.jpg",
    "assets/img/poster.jpg",
    "assets/img/jumatpagi.jpg",
    "assets/img/KegiatanJumat.jpg",
];

// Load carousel images
function loadCarousel(id, items) {
    const box = document.getElementById(id);

    items.forEach(item => {
        const wrapper = document.createElement("div");
        wrapper.className = "ekskul-item";

        wrapper.innerHTML = `
            <img src="${item.img}" alt="${item.name}">
            <div class="ekskul-overlay">
                <span>${item.name}</span>
            </div>
        `;

        box.appendChild(wrapper);
    });
}
function loadGaleri(id, items) {
    const box = document.getElementById(id);

    items.forEach(src => {
        const img = document.createElement("img");
        img.src = src;
        img.alt = "Galeri MI Al Hikmah";
        box.appendChild(img);
    });
}


loadCarousel("eksCarousel", ekskuls);
loadGaleri("galeriCarousel", galeriItems);



// AUTO SCROLL CAROUSEL
function autoScroll(id) {
    const el = document.getElementById(id);

    setInterval(() => {
        el.scrollBy({ left: 260, behavior: "smooth" });

        if (el.scrollLeft + el.clientWidth >= el.scrollWidth) {
            el.scrollTo({ left: 0, behavior: "smooth" });
        }
    }, 2500);
}

autoScroll("eksCarousel");
autoScroll("galeriCarousel");

// ============================================================
// DATA BERITA
// `date` diisi format YYYY-MM-DD, contoh: "2025-10-08".
// Kosongkan ("") kalau tanggal terbitnya belum diketahui. Kalau kosong,
// kartu di beranda tidak menampilkan tanggal, dan halaman beritanya juga
// tidak mengirim tanggal ke Google.
// Kalau mengubah tanggal di sini, samakan juga baris
// <time datetime="..."> di berita/<slug>/index.html.
// ============================================================
const news = [
    {
        img: "assets/img/pembukaankmp.jpg",
        title: "Pembukaan KOMPAC 2025",
        caption: "Klik untuk menonton pembukaan KOMPAC 2025.",
        link: "https://www.youtube.com/live/g1eJnG4KbZI?si=ZKNGOJny-ZONI3hd",
        url: "berita/kompac-2025-pembukaan/",
        date: "2025-10-08"
    },
    {
        img: "assets/img/hasilkmp.jpg",
        title: "Hasil babak penyisihan KOMPAC 2025",
        caption: "Klik untuk melihat daftar nama peserta yang lolos ke Babak Final KOMPAC 2025",
        link: "https://bit.ly/hasilpenyisihankompac2025",
        url: "berita/kompac-2025-penyisihan/",
        date: ""
    },
    {
        img: "assets/img/juarakmp.jpg",
        title: "MI AL HIKMAH JUARA HARAPAN 1 KOMPAC 2025",
        caption: "SELAMAT UNTUK MI AL HIKMAH JUARA HARAPAN 1 DALAM KATEGORI BHS INGGRIS TINGKAT MI, MENGALAHKAN 8000 PESERTA SENASIONAL.",
        link: "",
        url: "berita/kompac-2025-juara-harapan-1/",
        date: ""
    },
    {
        img: "assets/img/reportase.jpg",
        title: "Juara lomba Reportase Jambore",
        caption: "Selamat Juara 1 dan 2 Lomba reportase Jambore KKMI Jaksel.",
        link: "",
        url: "berita/reportase-jambore/",
        date: ""
    }
];

// Ubah "2025-10-08" menjadi "8 Oktober 2025"
function formatTanggal(iso) {
    const bulan = ["Januari", "Februari", "Maret", "April", "Mei", "Juni",
                   "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
    const bagian = iso.split("-").map(Number);
    if (bagian.length !== 3 || bagian.some(isNaN)) return "";
    return bagian[2] + " " + bulan[bagian[1] - 1] + " " + bagian[0];
}

const newsContainer = document.getElementById('news-container');

if (newsContainer) {
    news.forEach(item => {
        // Seluruh kartu berita mengarah ke halaman beritanya sendiri
        let box = document.createElement('a');
        box.classList.add('news-item');
        box.href = item.url;

        const tanggal = item.date ? formatTanggal(item.date) : "";

        box.innerHTML = `
            <img class="news-img" src="${item.img}" alt="${item.title}">
            <div class="news-title">${item.title}</div>
            ${tanggal ? `<div class="news-date">${tanggal}</div>` : ""}
            <div class="news-caption">${item.caption}</div>
        `;
        newsContainer.appendChild(box);
    });
}
