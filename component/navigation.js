
const pageContent = document.getElementById("page-content");

// Memuat halaman tanpa memuat ulang seluruh website
async function loadPage(url, addHistory = true) {
    try {
        const targetUrl = new URL(url, window.location.href);

        const response = await fetch(targetUrl.href);

        if (!response.ok) {
            throw new Error("Halaman tidak ditemukan: " + targetUrl.href);
        }

        const html = await response.text();

        const parser = new DOMParser();
        const newDocument = parser.parseFromString(html, "text/html");

        const newContent = newDocument.querySelector("#page-content");

        if (!newContent) {
            throw new Error("Elemen #page-content tidak ditemukan.");
        }

        // Ganti hanya isi halaman, bukan musik dan navbar
        pageContent.innerHTML = newContent.innerHTML;

        // Perbarui judul halaman
        document.title = newDocument.title;

        // Perbarui alamat browser
        if (addHistory) {
            history.pushState(
                { url: targetUrl.href },
                "",
                targetUrl.pathname + targetUrl.search + targetUrl.hash
            );
        }

        // Perbarui menu aktif
        updateActiveNavigation(targetUrl.href);

        // Kembali ke bagian atas
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    } catch (error) {
        console.error("Gagal memuat halaman:", error);

        // Jika gagal, buka halaman secara normal
        window.location.href = url;
    }
}


// Memperbarui menu yang sedang aktif
function updateActiveNavigation(url) {
    const currentUrl = new URL(url, window.location.href);

    document.querySelectorAll(".nav-links a[data-page]").forEach(link => {
        const linkUrl = new URL(link.href, window.location.href);

        link.classList.toggle(
            "active",
            linkUrl.pathname === currentUrl.pathname
        );
    });
}


// Menangani klik navigasi
document.addEventListener("click", function(event) {
    const link = event.target.closest("a[data-page]");

    if (!link) return;

    const targetUrl = new URL(link.href, window.location.href);

    // Abaikan tautan ke luar website
    if (targetUrl.origin !== window.location.origin) return;

    // Abaikan klik dengan tombol selain klik kiri
    if (event.button !== 0) return;

    // Abaikan jika pengguna menggunakan Ctrl, Shift, atau Alt
    if (event.ctrlKey || event.shiftKey || event.altKey || event.metaKey) {
        return;
    }

    event.preventDefault();

    if (targetUrl.pathname === window.location.pathname) {
        return;
    }

    loadPage(targetUrl.href);
});


// Menangani tombol Back dan Forward browser
window.addEventListener("popstate", function() {
    loadPage(window.location.href, false);
});


// Atur menu aktif ketika website pertama kali dibuka
updateActiveNavigation(window.location.href);
