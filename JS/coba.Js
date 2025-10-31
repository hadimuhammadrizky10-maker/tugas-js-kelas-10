function kelas() {
    console.log('saya berada di kelas X-PPLG')
}
kelas();
function nama () {
    alert('Nama saya adalah Hadi Muhammad Rizky')
}
nama();

function school (sekolah) {
    return sekolah;
}
document.write(`Saya bersekolah di ${school('SMK TI BAZMA')} <br>`);

function sapanama(nama) {
    console.log(`halo ` + nama + `, selamat belajar di SMK TI BAZMA`);
}
sapanama(`Kiky`);
sapanama(`Ahmad Gantenk`);

function tambah (a, b) {
    return a + b;
}
let hasil = tambah (5, 10);
console.log(`Hasil penjumlahan adalah: ` + hasil);

function luasPersegiPanjang(p, l) {
    return p * l;
}
document.write(`<br> Luas Persegi Panjang adalah: ` + luasPersegiPanjang(10, 5));
