function wordCount(text) {
    text = text.toLowerCase();
    let bersih = "";
    for (let i = 0; i < text.length; i++) {
        let kode = text.charCodeAt(i);
        if (
            (kode >= 97 && kode <= 122) ||
            (kode >= 48 && kode <= 57) ||
            kode === 32
        ) {
            bersih += text[i];
        } else {
            bersih += " ";
        }
    }
    let kata = bersih.trim().split(/\s+/);
    let frekuensi = {};
    for (let i = 0; i < kata.length; i++) {
        if (kata[i] === "") continue;
        if (frekuensi[kata[i]]) {
            frekuensi[kata[i]]++;
        } else {
            frekuensi[kata[i]] = 1;
        }
    }
    return frekuensi;
}
console.log(wordCount("Hello hello world!"));
