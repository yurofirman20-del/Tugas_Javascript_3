function flattenArray(arr) {
    let hasil = [];

    for (let i = 0; i < arr.length; i++) {
        if (Array.isArray(arr[i])) {
            let sementara = flattenArray(arr[i]);
            for (let j = 0; j < sementara.length; j++) {
                hasil.push(sementara[j]);
            }
        } else {
            hasil.push(arr[i]);
        }
    }
    return hasil;
}

console.log(flattenArray([1,[2,[3,4],5],[6]]))