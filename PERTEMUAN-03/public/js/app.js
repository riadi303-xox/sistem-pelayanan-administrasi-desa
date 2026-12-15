// Fungsi bantu yang dipakai semua halaman

// Memanggil API backend dan mengembalikan data JSON
async function api(url, method = 'GET', data) {
    const opsi = { method, headers: {} };
    if (data) {
        opsi.headers['Content-Type'] = 'application/json';
        opsi.body = JSON.stringify(data);
    }
    const res = await fetch(url, opsi);
    const json = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(json.message || 'Terjadi kesalahan');
    return json;
}

// Menampilkan pesan sukses / error di elemen tertentu
function tampilPesan(id, teks, jenis = 'error') {
    const el = document.getElementById(id);
    el.textContent = teks;
    el.className = 'pesan ' + jenis;
}

// Mencegah teks dari database dieksekusi sebagai HTML
function esc(teks) {
    const div = document.createElement('div');
    div.textContent = teks ?? '';
    return div.innerHTML;
}

const NAMA_BULAN = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
function formatTanggal(value) {
    if (!value) return '-';
    const d = new Date(String(value).replace(' ', 'T'));
    return `${d.getDate()} ${NAMA_BULAN[d.getMonth()]} ${d.getFullYear()}`;
}

function badgeStatus(status) {
    return `<span class="badge ${status}">${status}</span>`;
}

// Cek login, arahkan ke halaman login jika belum / role tidak sesuai
async function cekLogin(roleWajib) {
    try {
        const { user } = await api('/api/auth/me');
        if (roleWajib && user.role !== roleWajib) {
            location.href = user.role === 'admin' ? '/admin.html' : '/warga.html';
            return null;
        }
        return user;
    } catch {
        location.href = '/login.html';
        return null;
    }
}

async function logout() {
    await api('/api/auth/logout', 'POST');
    location.href = '/login.html';
}

// Navigasi tab
function aktifkanTab() {
    document.querySelectorAll('.tab').forEach((tab) => {
        tab.addEventListener('click', () => {
            document.querySelectorAll('.tab').forEach((t) => t.classList.remove('aktif'));
            document.querySelectorAll('.panel').forEach((p) => p.classList.remove('aktif'));
            tab.classList.add('aktif');
            document.getElementById(tab.dataset.panel).classList.add('aktif');
        });
    });
}
