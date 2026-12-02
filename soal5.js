function fizzBuzzPlus(n) {
    let result = [];

    for (let i = 1; i <= n; i++) {
        if (i % 15 === 0) {
            result.push("FizzBuzz");
        } else if (i % 3 === 0) {
            result.push("Fizz");
        } else if (i % 5 === 0) {
            result.push("Buzz");
        } else if (i % 7 === 0) {
            result.push("Plus");
        } else {
            result.push(i);
        }
    }

    return result;
}

console.log(fizzBuzzPlus(15));