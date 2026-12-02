function isPalindrome(str){
    kata = str.toLowerCase();
    let kiri = 0;
    let kanan = kata.length -1;
    while (kiri < kanan){
        let kodekiri = kata.charCodeAt(kiri);
        if((kodekiri < 48 || kodekiri > 57) && (kodekiri < 97 || kodekiri > 122)){
            kiri ++;
            continue;
        }
        let kodekanan = kata.charCodeAt(kanan);
        if((kodekanan < 48 || kodekanan > 57) && (kodekanan < 97 || kodekanan > 122)){
            kanan--;
            continue;
        }
        if(kata[kiri] !== kata[kanan]){
            return false;
        }
        kiri ++;
        kanan--;
    }
    return true;
}

console.log(isPalindrome("A man, a plan, a canal: Panama"));