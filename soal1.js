function reverseWords(sentence) {
    let kata = sentence.trim().split(/\s+/);

    let kiri = 0;
    let kanan = kata.length - 1;

    while (kiri < kanan) {
        let KataSementara = kata[kiri];

        kata[kiri] = kata[kanan];
        kata[kanan] = KataSementara;

        kiri++;
        kanan--;
    }

    return kata.join(" ");
}

console.log(reverseWords("   Saya   Belajar Javascript   "));