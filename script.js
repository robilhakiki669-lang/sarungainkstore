/* ================= NAVBAR MOBILE ================= */
const menuBtn = document.getElementById('mobile-menu');
const navLinks = document.getElementById('nav-list');

// buka / tutup menu
menuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// tutup menu saat link diklik
document.querySelectorAll('#nav-list a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});


/* ================= ZOOM FOTO ================= */
const modal = document.getElementById("photoModal");
const modalImg = document.getElementById("imgZoom");
const closeModal = document.querySelector(".close-modal");

// buka modal saat gambar diklik
document.querySelectorAll('.menu-card img').forEach(img => {
    img.addEventListener('click', () => {
        modal.style.display = "block";
        modalImg.src = img.src;
    });
});

// tutup modal (tombol X)
closeModal.addEventListener('click', () => {
    modal.style.display = "none";
});

// tutup modal klik area luar
window.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.style.display = "none";
    }
});


/* ================= FILTER KATEGORI ================= */
document.querySelectorAll('.category-btn').forEach(button => {
    button.addEventListener('click', () => {

        // reset active
        document.querySelectorAll('.category-btn')
            .forEach(btn => btn.classList.remove('active'));

        // aktifkan tombol
        button.classList.add('active');

        const filter = button.dataset.filter;

        // filter menu
        document.querySelectorAll('.menu-card').forEach(card => {
            card.style.display =
                filter === 'all' || card.classList.contains(filter)
                ? 'block'
                : 'none';
        });
    });
});
