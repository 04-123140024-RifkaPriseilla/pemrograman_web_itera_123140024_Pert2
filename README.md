# Rifka’s Daily Notes
Aplikasi web sederhana untuk mencatat hal-hal penting setiap hari dengan tampilan lembut bertema **pink pastel**.  
Data catatan tersimpan otomatis di perangkat pengguna menggunakan **localStorage**.

## Fungsi Aplikasi
Aplikasi ini berfungsi sebagai **personal dashboard** untuk mencatat dan menyimpan kegiatan atau hal penting sehari-hari tanpa perlu koneksi internet.

### Fitur-fitur
- Menampilkan **tanggal dan waktu real-time (dengan detik)**  
- Menambah dan menghapus catatan harian  
- Menyimpan catatan otomatis di **localStorage** (tidak hilang saat halaman ditutup)  

## Tampilan Aplikasi
![Screenshot Aplikasi](screenshot/tampilan.png)

## Fitur ES6+ yang Digunakan
1. `const` & `let` : Deklarasi variabel modern yang aman 
2. Arrow Function : Penulisan fungsi singkat dan bersih (mis. event listener untuk Enter) 
3. Template Literal : Penggabungan string (`datetimeEl.textContent = ...`) 
4. `localStorage` API : Menyimpan data secara permanen di browser 
5. Event Listeners : Menangani interaksi pengguna (klik dan Enter) 
6. `setInterval()` : Memperbarui waktu secara real-time 