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
    "assets/img/silat.jpg",
    "assets/img/pramuka.jpg",
    "assets/img/renang.jpg",
    "assets/img/pelantikandokter.jpg",
    "assets/img/futsal.jpg",
    "assets/img/marawis.jpg",
];

const galeriItems = [
    "assets/img/plang.jpg",
    "assets/img/guru.jpg",
    "assets/img/pelantikandokter.jpg",
    "assets/img/juarasilat.jpg",
    "assets/img/polis.jpg",
    "assets/img/latihan.jpg",
    "assets/img/belajar.jpg",
    "assets/img/studytour.jpg",
    "assets/img/poster.jpg",
    "assets/img/jumatpagi.jpg",
    "assets/img/Kegiatanjumat.jpg",
];

// Load carousel images
function loadCarousel(id, items) {
    const box = document.getElementById(id);
    items.forEach(src => {
        let img = document.createElement("img");
        img.src = src;
        box.appendChild(img);
    });
}

loadCarousel("eksCarousel", ekskuls);
loadCarousel("galeriCarousel", galeriItems);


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

// NEWS
const news = [
    {
        img: "assets/img/pembukaankmp.jpg",
        title: "Pembukaan KOMPAC 2025",
        caption: "Klik untuk menonton pembukaan KOMPAC 2025.",
        link: "https://www.youtube.com/live/g1eJnG4KbZI?si=ZKNGOJny-ZONI3hd"
    },
    {
        img: "assets/img/hasilkmp.jpg",
        title: "Hasil babak penyisihan KOMPAC 2025",
        caption: "Klik ntuk melihat daftar nama peserta yang lolos ke Babak Final KOMPAC 2025",
        link: "https://bit.ly/hasilpenyisihankompac2025"
    },
    {
        img: "assets/img/juarakmp.jpg",
        title: "MI AL HIKMAH JUARA HARAPAN 1 KOMPAC 2025",
        caption: "SELAMAT UNTUK MI AL HIKMAH JUARA HARAPAN 1 DALAM KATEGORI BHS INGGRIS TINGKAT MI, MENGALAHKAN 8000 PESERTA SENASIONAL.",
        link: ""
    },
    {
        img: "assets/img/reportase.jpg",
        title: "Juara lomba Reportase Jambore",
        caption: "Selamat Juara 1 dan 2 Lomba reportase Jambore KKMI Jaksel.",
        link: ""
    }
];

const newsContainer = document.getElementById('news-container');

news.forEach(item => {
    let box = document.createElement('a'); // pakai <a> agar seluruh box bisa diklik
    box.classList.add('news-item');
    box.href = item.link;
    box.target = "_blank"; // buka tab baru
    box.innerHTML = `
        <img class="news-img" src="${item.img}" alt="berita">
        <div class="news-title">${item.title}</div>
        <div class="news-caption">${item.caption}</div>
    `;
    newsContainer.appendChild(box);
});



news.forEach(n => {
    let div = document.createElement("div");
    div.className = "news-item";
    div.innerText = n;
    newsBox.appendChild(div);
});
