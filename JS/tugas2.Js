function nama() {
    document.write("halo nama saya adalah Hadi Muhammad Rizky");
}
nama();
function umur(age){
    document.write(" umur saya adalah " + age + " tahun");
}
umur(15);
function sekolah(school){
    document.write(" saya bersekolah di " + school);
}
sekolah("SMK TI BAZMA");
function hobi(hobby){
    document.write(" hobi saya adalah " + hobby);
}
hobi("mancing perkoron");
function alamat(address){
    document.write(" saya tinggal di " + address);
}
alamat("Sebelah GH ONIC");
function cita(cita2){
    document.write(" cita-cita saya adalah " + cita2);
}
cita("nikahin Go Youn Jung");
function pacar(love){
    document.write(" pacar saya adalah " + love);
}
pacar("Jang Won Young");


function nama (sapaan){
    return sapaan;
}
function umur (age){
    return age;
}
function sekolah (school){
    return school;
}
function hobi (hobby){
    return hobby;
}
function alamat (address){
    return address;
}
function cita (cita2){
    return cita2;
}
function pacar (love){
    return love;
}


document.write(` Halo nama saya adalah ${nama('Hadi Muhammad Rizky')} umur saya adalah ${umur(15)} tahun saya bersekolah di ${sekolah('SMK TI BAZMA')} hobi saya adalah ${hobi('mancing perkoro')} saya tinggal di ${alamat('Sebelah GH ONIC')} cita-cita saya adalah ${cita('nikahin Go Youn Jung')} pacar saya adalah ${pacar('Jang Won Young')}`);