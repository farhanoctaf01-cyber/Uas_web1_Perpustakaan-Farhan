document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('transactionForm');
    const tableBody = document.querySelector('#transactionTable tbody');

    // --- BAGIAN 1: MENYIMPAN DATA (Dijalankan di halaman transaksi.html) ---
    if (form) {
        form.addEventListener('submit', function(event) {
            event.preventDefault(); // Mencegah halaman refresh

            const nama = document.getElementById('namaTransaksi').value;
            const jumlah = document.getElementById('jumlah').value;
            const kategori = document.getElementById('kategori').value;

            // Validasi sederhana
            if (nama && jumlah && kategori) {
                // Ambil data lama dari LocalStorage (jika ada), jika tidak ada buat array kosong
                const daftarTransaksi = JSON.parse(localStorage.getItem('dataTransaksi')) || [];

                // Tambahkan data baru ke array
                daftarTransaksi.push({
                    nama: nama,
                    jumlah: jumlah,
                    kategori: kategori
                });

                // Simpan kembali array yang sudah diperbarui ke LocalStorage
                localStorage.setItem('dataTransaksi', JSON.stringify(daftarTransaksi));

                alert("Data Berhasil Disimpan!");
                form.reset(); // Kosongkan form kembali
            } else {
                alert("Mohon isi semua kolom!");
            }
        });
    }

    // --- BAGIAN 2: MENAMPILKAN DATA (Dijalankan di halaman daftar-transaksi.html) ---
    if (tableBody) {
        // Ambil data dari LocalStorage
        const daftarTransaksi = JSON.parse(localStorage.getItem('dataTransaksi')) || [];

        // Masukkan setiap data ke dalam baris tabel
        daftarTransaksi.forEach(function(item) {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${item.nama}</td>
                <td>${item.jumlah}</td>
                <td>${item.kategori}</td>
            `;
            tableBody.appendChild(row);
        });
    }
});