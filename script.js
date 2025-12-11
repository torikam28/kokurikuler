// script.js - produk + modal detail + carousel + modal gambar + smooth scroll

const productsData = {
    tahu: {
        title: "Tahu Kuning Kediri",
        emoji: "🥡",
        description: "Tahu Kuning merupakan salah satu ikon utama Kediri dan membuat kota ini dijuluki 'Kota Tahu'. Nama 'tahu kuning' berasal dari pewarna alami kunyit.",
        history: "Sejarah tahu kuning Kediri dimulai sejak abad ke-19 ketika pedagang Tiongkok membawa teknologi pembuatan tahu ke Indonesia. Teknik ini melibatkan penggunaan kunyit alami sebagai pewarna dan proses pengepresan yang ketat untuk menghasilkan tekstur padat yang tidak berongga.",
        characteristics: [
            "Warna kuning cerah, berasal dari pewarna alami kunyit",
            "Bentuk kotak presisi, tekstur padat, tidak berongga",
            "Rasa gurih dan bersih tanpa rasa asam",
            "Dapat digoreng tanpa pecah dan tahan lebih lama daripada tahu putih",
            "Tidak mengandung bahan kimia berbahaya"
        ],
        howtomake: [
            "Kedelai direndam beberapa jam hingga lunak",
            "Digiling dan dimasak untuk menghasilkan sari kedelai",
            "Sari kedelai dicampur bahan penggumpal alami",
            "Endapan tahu ditiriskan dan dipress hingga padat",
            "Dicelupkan dalam larutan kunyit untuk menjadi tahu kuning"
        ],
        nutrition: "Kaya protein, rendah lemak, sumber mineral (kalsium, zat besi), dan menggunakan pewarna alami kunyit.",
        howtoeat: [
            "Digoreng kering sebagai camilan",
            "Dicampur dalam sayur atau tumisan",
            "Dijual sebagai oleh-oleh khas Kediri"
        ],
        wheretoget: "Tersedia di pasar tradisional Kediri (Pasar Bandar) dan toko oleh-oleh.",
        price: "Rp 3.000 - Rp 8.000 per bungkus"
    },
    tumpang: {
        title: "Sambal Tumpang Kediri",
        emoji: "🌶️",
        description: "Sambal Tumpang adalah hidangan tradisional Kediri berbahan dasar tempe semangit yang difavoritkan untuk cita rasa umami-nya.",
        history: "Memanfaatkan tempe yang difermentasi lama sehingga menghasilkan rasa gurih kompleks mirip miso.",
        characteristics: [
            "Warna merah kekuningan atau kecokelatan",
            "Tekstur creamy dan lembut",
            "Aroma fermentasi tempe khas"
        ],
        howtomake: [
            "Tempe semangit dihancurkan",
            "Tumis bumbu hingga harum",
            "Tambahkan santan dan tempe, masak hingga mengental"
        ],
        nutrition: "Kaya protein, probiotik, mineral, vitamin B kompleks.",
        howtoeat: [
            "Pendamping nasi pecel",
            "Dengan lontong, tahu goreng, atau kerupuk"
        ],
        wheretoget: "Warung makan tradisional dan pasar Kediri.",
        price: "Rp 2.000 - Rp 5.000 per porsi"
    },
    gethuk: {
        title: "Gethuk Pisang Kediri",
        emoji: "🍌",
        description: "Gethuk Pisang berbahan pisang raja nangka yang dikukus dan dibungkus daun pisang, cocok sebagai oleh-oleh.",
        history: "Gethuk berasal dari bahasa Jawa 'gethok' (menghaluskan), dipopulerkan sebagai makanan tradisional.",
        characteristics: [
            "Tekstur padat dan agak kenyal",
            "Aroma manis alami dari pisang kukus",
            "Dibungkus daun pisang"
        ],
        howtomake: [
            "Kukus pisang hingga empuk",
            "Haluskan dan tambahkan sedikit gula bila perlu",
            "Bentuk dan bungkus dengan daun pisang"
        ],
        nutrition: "Kaya serat, kalium, vitamin B6.",
        howtoeat: [
            "Camilan pagi/sore",
            "Pendamping teh hangat"
        ],
        wheretoget: "Warung kopi tradisional, pasar, toko oleh-oleh.",
        price: "Rp 2.000 - Rp 4.000 per bungkus"
    },
    bekicot: {
        title: "Sate Bekicot Kediri",
        emoji: "🐌",
        description: "Sate Bekicot berasal dari Kandat, Kediri — kuliner ekstrem tinggi protein dan populer sebagai makanan stamina.",
        history: "Tradisi Bekicot di Kandat, sering disajikan untuk meningkatkan stamina pekerja.",
        characteristics: [
            "Daging kenyal namun empuk setelah pengolahan",
            "Rasa gurih rempah",
            "Aroma khas setelah pemanggangan"
        ],
        howtomake: [
            "Bersihkan bekicot, rebus hingga empuk",
            "Keluarkan daging, rendam bumbu, tusuk sate, bakar hingga matang"
        ],
        nutrition: "Protein tinggi, rendah lemak, kaya mineral.",
        howtoeat: [
            "Sate bakar dengan sambal kacang",
            "Keripik bekicot sebagai camilan"
        ],
        wheretoget: "Warung tradisional di Kandat dan pasar malam.",
        price: "Rp 15.000 - Rp 25.000 per porsi"
    }
};

// Open detail modal and fill content
function goToDetail(productId) {
    const product = productsData[productId];
    if (!product) return;

    const modal = document.getElementById('detailModal');
    const detailContent = document.getElementById('detailContent');
    if (!modal || !detailContent) return;

    detailContent.innerHTML = `
        <div class="detail-header">
            <h1 class="detail-title">${product.emoji} ${product.title}</h1>
        </div>

        <div class="detail-body">
            <div class="detail-section">
                <h2>Deskripsi</h2>
                <p>${product.description}</p>
            </div>

            <div class="detail-section">
                <h2>Sejarah & Asal Usul</h2>
                <p>${product.history || '-'}</p>
            </div>

            <div class="detail-section">
                <h2>Ciri-Ciri Khas</h2>
                <ul class="detail-list">
                    ${product.characteristics.map(c => `<li>${c}</li>`).join('')}
                </ul>
            </div>

            <div class="detail-section">
                <h2>Cara Pembuatan</h2>
                <ol class="detail-list">
                    ${product.howtomake.map(s => `<li>${s}</li>`).join('')}
                </ol>
            </div>

            <div class="detail-section">
                <h2>Kandungan Gizi & Manfaat</h2>
                <p>${product.nutrition || '-'}</p>
            </div>

            <div class="detail-section">
                <h2>Cara Penyajian & Cara Makan</h2>
                <ul class="detail-list">
                    ${product.howtoeat.map(w => `<li>${w}</li>`).join('')}
                </ul>
            </div>

            <div class="detail-section">
                <h2>Tempat Mendapatkan</h2>
                <p>${product.wheretoget}</p>
            </div>

            <div class="detail-section">
                <h2>Harga</h2>
                <p><strong>${product.price}</strong></p>
            </div>
        </div>
    `;

    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

// Close detail modal
function closeDetailModal() {
    const modal = document.getElementById('detailModal');
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = '';
    }
}

// Carousel & modal image setup
function setupCarousel() {
    // Setup thumbnail image clicks for enlargement
    const thumbs = document.querySelectorAll('.carousel-thumbs .thumb');
    
    thumbs.forEach(thumb => {
        thumb.addEventListener('click', () => {
            const imgModal = document.getElementById('imageModal');
            if (!imgModal) return;
            document.getElementById('modalImage').src = thumb.src;
            document.getElementById('modalCaption').textContent = thumb.alt || '';
            imgModal.setAttribute('aria-hidden', 'false');
        });
    });
}

// image modal close
function setupImageModal() {
    const modalClose = document.querySelector('.modal-close');
    const imgModal = document.getElementById('imageModal');
    if (modalClose && imgModal) {
        modalClose.addEventListener('click', () => {
            imgModal.setAttribute('aria-hidden', 'true');
        });
        imgModal.addEventListener('click', (e) => {
            if (e.target === imgModal) imgModal.setAttribute('aria-hidden', 'true');
        });
    }
}

// smooth scroll for anchor links
function setupSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const target = document.querySelector(link.getAttribute('href'));
            if (target) target.scrollIntoView({ behavior: 'smooth' });
        });
    });
}

// DOM ready
document.addEventListener('DOMContentLoaded', () => {
    setupCarousel();

    setupImageModal();
    setupSmoothScroll();
// ---------- Image fallback: jika gambar lokal gagal, gunakan Unsplash fallback ----------
(function enableImageFallbacks() {
    const fallbackUrls = [
        'https://images.unsplash.com/photo-1543353071-873f17a7a088?auto=format&fit=crop&w=1200&q=80', // tahu
        'https://images.unsplash.com/photo-1604908812428-1e9f1a4be0c6?auto=format&fit=crop&w=1200&q=80', // sambal
        'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80', // gethuk
        'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=80'  // sate
    ];

    // semua slides + thumbs
    const slides = document.querySelectorAll('.carousel-slide');
    const thumbs = document.querySelectorAll('.carousel-thumbs .thumb');

    slides.forEach((img, idx) => {
        img.onerror = function() {
            // fallback menggunakan URL berdasarkan index, jika ada
            const fb = fallbackUrls[idx % fallbackUrls.length];
            if (this.src !== fb) {
                this.src = fb;
            }
            this.onerror = null;
        };
        // juga lakukan fallback jika src kosong
        if (!img.getAttribute('src')) {
            const fb = fallbackUrls[idx % fallbackUrls.length];
            img.src = fb;
        }
    });

    thumbs.forEach((img, idx) => {
        img.onerror = function() {
            const fb = fallbackUrls[idx % fallbackUrls.length];
            if (this.src !== fb) this.src = fb;
            this.onerror = null;
        };
        if (!img.getAttribute('src')) {
            const fb = fallbackUrls[idx % fallbackUrls.length];
            img.src = fb;
        }
    });
})();
    // close detail modal by clicking overlay
    const detailModal = document.getElementById('detailModal');
    if (detailModal) {
        detailModal.addEventListener('click', (e) => {
            if (e.target === detailModal) closeDetailModal();
        });
    }
});