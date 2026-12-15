// Logika halaman admin
let dataPenduduk = [];

function bukaModal(id) { document.getElementById(id).classList.add('tampil'); }
function tutupModal(id) { document.getElementById(id).classList.remove('tampil'); }

// ---------- Data penduduk ----------
async function muatPenduduk() {
    const cari = document.getElementById('cariPenduduk').value.trim();
    dataPenduduk = await api('/api/penduduk' + (cari ? `?cari=${encodeURIComponent(cari)}` : ''));
    const tbody = document.getElementById('tabelPenduduk');

    if (dataPenduduk.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" class="kecil">Data tidak ditemukan.</td></tr>';
        return;
    }

    tbody.innerHTML = dataPenduduk.map((p) => `
        <tr>
            <td>${esc(p.nik)}</td>
            <td>${esc(p.nama)}</td>
            <td>${p.jenis_kelamin}</td>
            <td>${formatTanggal(p.tanggal_lahir)}</td>
            <td>${esc(p.alamat)} RT ${esc(p.rt)}/RW ${esc(p.rw)}</td>
            <td>${esc(p.pekerjaan)}</td>
            <td><div class="aksi">
                <button class="btn btn-kecil" onclick="bukaFormPenduduk(${p.id})">Ubah</button>
                <button class="btn btn-merah btn-kecil" onclick="hapusPenduduk(${p.id})">Hapus</button>
            </div></td>
        </tr>`).join('');
}

function bukaFormPenduduk(id) {
    const f = document.getElementById('formPenduduk');
    f.reset();
    f.rec_id.value = '';
    document.getElementById('pesanPenduduk').className = 'pesan';
    document.getElementById('judulModalPenduduk').textContent = id ? 'Ubah Penduduk' : 'Tambah Penduduk';

    if (id) {
        const p = dataPenduduk.find((x) => x.id === id);
        f.rec_id.value = p.id;
        Object.keys(p).forEach((k) => {
            if (k !== 'id' && f.elements[k]) f.elements[k].value = k === 'tanggal_lahir' ? p[k].slice(0, 10) : p[k];
        });
    }
    bukaModal('modalPenduduk');
}

document.getElementById('formPenduduk').addEventListener('submit', async (e) => {
    e.preventDefault();
    const f = e.target;
    const data = Object.fromEntries(new FormData(f));
    const id = data.rec_id;
    delete data.rec_id;

    try {
        if (id) await api(`/api/penduduk/${id}`, 'PUT', data);
        else await api('/api/penduduk', 'POST', data);
        tutupModal('modalPenduduk');
        muatPenduduk();
    } catch (err) {
        tampilPesan('pesanPenduduk', err.message);
    }
});

async function hapusPenduduk(id) {
    if (!confirm('Hapus data penduduk ini? Akun warga yang terhubung tidak bisa mengajukan surat lagi.')) return;
    try {
        await api(`/api/penduduk/${id}`, 'DELETE');
        muatPenduduk();
    } catch (err) {
        alert(err.message);
    }
}

// ---------- Inisialisasi ----------
let timerCari;
document.getElementById('cariPenduduk').addEventListener('input', () => {
    clearTimeout(timerCari);
    timerCari = setTimeout(muatPenduduk, 300);
});

(async () => {
    const user = await cekLogin('admin');
    if (!user) return;
    document.getElementById('namaUser').textContent = user.nama;
    muatPenduduk();
})();
