// function perkalian(a, b = 1 ) {
// 		const c = a * b;
// 		return c;
// }

// console.log(perkalian(5));

// function hitungNilai () {
//     let PABP = Number(prompt("Masukan nilai PABP"))
//     let MTK = Number(prompt("Masukan nilai MTK"))
//     let DPK = Number(prompt("Masukan nilai DPK"))
//     let ratarata = (PABP - MTK - DPK) / 3
//     if (ratarata > 80 && ratarata <100) {
//         return "A"
//     } else if (ratarata > 75 && ratarata <79){
//         return "B"
//     } else if (ratarata >65 && ratarata <74) {
//         return "C"
//     } else if (ratarata > 40 && ratarata <64){
//         return "D"
//     } else if (ratarata > 0 && ratarata < 39) {
//         return "E"
//     } else {
//         return "K"
//     }
    
// }
// alert(hitungNilai())

function laporanCode (kode){
    kode = Number(prompt("Masukan nomor kode pegawai : "))//22505197803//
    let golongam = kode.substring(0,1);
    let tanggal = kode.substring (1,3)
    let bulan = kode.substring (3,5)
    let tahun = kode.substring (5, 9)
    let nomorUrut = kode.substring (9, 11)
    return 

}