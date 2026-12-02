function toRupiah(nominal){
    let negatif = nominal < 0;
    nominal = Math.abs(nominal);
    nominal = Math.round(nominal);
    let angka = String(nominal);
    let hasil = "";
    let hitung = 0;

    for(let i = angka.length - 1; i >= 0; i--){
        hasil = angka[i] + hasil;
        hitung ++
    if(hitung % 3 === 0 && i !== 0){
        hasil = "." + hasil;
    }
    }
    if (negatif){
        hasil = "-" + hasil;
    }
    return "Rp" + hasil
}

console.log(toRupiah(1500000));