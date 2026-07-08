document.addEventListener('DOMContentLoaded', () => {
    
    // INTERAKSI 1: Mobile Hamburger Menu
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');

    menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Menutup menu saat link navigasi di-klik (Untuk mobile)
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            menuToggle.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });


    // INTERAKSI 2: Efek Efek Blur/Scrolled Navbar
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });


    // INTERAKSI 3: Efek Toast Notification saat klik 'Pesan'
    const orderButtons = document.querySelectorAll('.btn-order');
    
    orderButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            // Mengambil nama kopi dari card terdekat
            const coffeeCard = e.target.closest('.menu-card');
            const coffeeName = coffeeCard.querySelector('h3').innerText;
            
            // Buat elemen notifikasi secara dinamis
            const toast = document.createElement('div');
            toast.style.position = 'fixed';
            toast.style.bottom = '20px';
            toast.style.right = '20px';
            toast.style.backgroundColor = '#4a3424';
            toast.style.color = '#fff';
            toast.style.padding = '15px 25px';
            toast.style.borderRadius = '8px';
            toast.style.boxShadow = '0 10px 30px rgba(0,0,0,0.2)';
            toast.style.zIndex = '10000';
            toast.style.fontFamily = 'sans-serif';
            toast.style.transition = 'all 0.5s ease';
            toast.style.opacity = '0';
            toast.style.transform = 'translateY(20px)';
            
            toast.innerHTML = `<i class="fas fa-check-circle" style="color: #dcae82; margin-right: 10px;"></i> ${coffeeName} berhasil ditambahkan ke keranjang!`;
            
            document.body.appendChild(toast);
            
            // Trigger Animasi Masuk
            setTimeout(() => {
                toast.style.opacity = '1';
                toast.style.transform = 'translateY(0)';
            }, 10);
            
            // Hilangkan otomatis setelah 3 detik
            setTimeout(() => {
                toast.style.opacity = '0';
                toast.style.transform = 'translateY(20px)';
                setTimeout(() => {
                    toast.remove();
                }, 500);
            }, 3000);
        });
    });


    // INTERAKSI 4: Active Navigation State saat scroll
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });
});

// Tambahkan ini di dalam DOMContentLoaded script.js kamu
const cards = document.querySelectorAll('.menu-card');

cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const cardRect = card.getBoundingClientRect();
        const cardWidth = cardRect.width;
        const cardHeight = cardRect.height;
        
        // Hitung titik tengah kartu
        const centerX = cardRect.left + cardWidth / 2;
        const centerY = cardRect.top + cardHeight / 2;
        
        // Hitung jarak kursor dari titik tengah
        const mouseX = e.clientX - centerX;
        const mouseY = e.clientY - centerY;
        
        // Ubah ke derajat kemiringan (max 10 derajat agar tidak berlebihan)
        const rotateX = (-mouseY / (cardHeight / 2)) * 10;
        const rotateY = (mouseX / (cardWidth / 2)) * 10;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
    });
    
    // Kembalikan ke posisi semula saat mouse keluar
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)';
    });
});

// INTERAKSI 5: Efek Submit Form Kontak (Memicu Toast Notifikasi)
const contactForm = document.getElementById('contact-form');

if (contactForm) {
    contactForm.addEventListener('submit', () => {
        const nameInput = document.getElementById('form-name').value;
        
        // Membuat toast notifikasi sukses mirip tombol pesan produk sebelumnya
        const contactToast = document.createElement('div');
        contactToast.style.position = 'fixed';
        contactToast.style.bottom = '20px';
        contactToast.style.right = '20px';
        contactToast.style.backgroundColor = '#8c6246'; // Menggunakan warna Latte hangat
        contactToast.style.color = '#fff';
        contactToast.style.padding = '15px 25px';
        contactToast.style.borderLeft = '5px solid #dcae82';
        contactToast.style.borderRadius = '8px';
        contactToast.style.boxShadow = '0 10px 30px rgba(0,0,0,0.3)';
        contactToast.style.zIndex = '10000';
        contactToast.style.transition = 'all 0.5s ease';
        contactToast.style.opacity = '0';
        contactToast.style.transform = 'translateY(20px)';
        
        contactToast.innerHTML = `<i class="fas fa-paper-plane" style="margin-right: 10px;"></i> Terima kasih, <b>${nameInput}</b>! Pesanmu telah terkirim.`;
        
        document.body.appendChild(contactToast);
        
        // Animasi Masuk
        setTimeout(() => {
            contactToast.style.opacity = '1';
            contactToast.style.transform = 'translateY(0)';
        }, 10);
        
        // Reset isi formulir setelah berhasil dikirim
        contactForm.reset();
        
        // Animasi Keluar (3 detik)
        setTimeout(() => {
            contactToast.style.opacity = '0';
            contactToast.style.transform = 'translateY(20px)';
            setTimeout(() => {
                contactToast.remove();
            }, 500);
        }, 3500);
    });
}

// INTERAKSI 6 & 7: Kombinasi Tombol Scroll to Top & WhatsApp Dinamis
const scrollTopBtn = document.getElementById('scroll-to-top');
const whatsappBtn = document.getElementById('whatsapp-floating');

if (scrollTopBtn && whatsappBtn) {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 400) {
            // Jika di-scroll ke bawah, tampilkan tombol scroll ke atas
            scrollTopBtn.classList.add('show');
            // Kembalikan posisi tombol WA ke atas menumpuk
            whatsappBtn.classList.remove('shift-down');
        } else {
            // Jika di posisi paling atas, sembunyikan tombol scroll ke atas
            scrollTopBtn.classList.remove('show');
            // Turunkan posisi tombol WA ke bawah agar estetik tidak menggantung kosong
            whatsappBtn.classList.add('shift-down');
        }
    });

    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// INTERAKSI 8: Fitur Reservasi Tempat Interaktif via WhatsApp
const tabButtons = document.querySelectorAll('.tab-btn');
const resForm = document.getElementById('res-form');
let selectedSpace = "Indoor AC (Quiet Zone)"; // Default Pilihan Space

// Logika klik ganti pilihan tipe ruangan
tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        tabButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        selectedSpace = btn.getAttribute('data-space');
    });
});

// Logika submit form langsung kirim pesan ke WhatsApp toko
if (resForm) {
    resForm.addEventListener('submit', () => {
        const name = document.getElementById('res-name').value;
        const date = document.getElementById('res-date').value;
        const time = document.getElementById('res-time').value;
        
        // Nomor HP WhatsApp Kedai Kopi Rafa (Ganti sesuai kebutuhan)
        const waNumber = "6282277361612"; 
        
        // Menyusun template teks pesan otomatis
        const textMessage = `Halo Kedai Kopi Rafa, saya ingin melakukan reservasi meja/space:%0A%0A` +
                            `• *Nama:* ${encodeURIComponent(name)}%0A` +
                            `• *Pilihan Area:* ${encodeURIComponent(selectedSpace)}%0A` +
                            `• *Tanggal:* ${encodeURIComponent(date)}%0A` +
                            `• *Jam Datang:* ${encodeURIComponent(time)} WIB%0A%0A` +
                            `Apakah untuk slot tersebut masih tersedia tempat? Terima kasih!`;
        
        // Redirect buka aplikasi WhatsApp baru
        window.open(`https://wa.me/${waNumber}?text=${textMessage}`, '_blank');
    });
}