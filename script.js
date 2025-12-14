/* script.js */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Toggle Menu Mobile
    const menuToggle = document.getElementById('menu-toggle');
    const mobileNav = document.getElementById('mobile-nav');

    menuToggle.addEventListener('click', () => {
        mobileNav.classList.toggle('active');
        // Ubah ikon toggle
        menuToggle.textContent = mobileNav.classList.contains('active') ? '✕' : '☰';
    });

    // Tutup menu saat link diklik (di mobile)
    mobileNav.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            mobileNav.classList.remove('active');
            menuToggle.textContent = '☰';
        });
    });

    // 2. Navbar Background Scroll
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 3. Gallery Filtering
    const filterButtons = document.querySelectorAll('.filter');
    const photoItems = document.querySelectorAll('.photo-item');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Hapus 'active' dari semua tombol, tambahkan ke tombol saat ini
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const category = button.dataset.category;

            photoItems.forEach(item => {
                const itemCategory = item.dataset.category;

                // Logika Filter
                if (category === 'all' || itemCategory === category) {
                    item.style.display = 'block';
                    setTimeout(() => {
                        item.classList.remove('hidden');
                        item.style.opacity = '1';
                    }, 10);
                } else {
                    item.style.opacity = '0';
                    setTimeout(() => {
                        item.classList.add('hidden');
                        item.style.display = 'none';
                    }, 500); // Sesuaikan dengan durasi transisi CSS
                }
            });
        });
    });
});