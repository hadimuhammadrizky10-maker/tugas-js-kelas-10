let nis = 87654321;
let nama = "Kiky";
let nilai = 100;
let grade;

if (nilai <= 50){
    grade = "F";
} else if (nilai <= 65){
    grade = "D";
} else if (nilai <= 80){
    grade = "C";
} else if (nilai <= 90){
    grade = "B";
} else {
    grade = "A";
}
 
document.writeln("NIS : " + nis + "<br>");
document.writeln("Nama : " + nama + "<br>");
document.writeln("Nilai : " + nilai + "<br>");
document.writeln("Grade : " + grade + "<br>");  



