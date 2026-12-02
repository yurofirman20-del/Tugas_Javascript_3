class Calculator {
  #value = 0;
  #history = [];

  get result() {
    return this.#value;
  }

  get history() {
    return [...this.#history];
  }

  setValue(value) {
    this.#value = value;
    this.#history.push(`Set value: ${value}`);
    return this;
  }

  add(value) {
    this.#value += value;
    this.#history.push(`Add: ${value}`);
    return this;
  }

  subtract(value) {
    this.#value -= value;
    this.#history.push(`Subtract: ${value}`);
    return this;
  }

  multiply(value) {
    this.#value *= value;
    this.#history.push(`Multiply: ${value}`);
    return this;
  }

  divide(value) {
    if (value !== 0) {
      this.#value /= value;
    }

    this.#history.push(`Divide: ${value}`);
    return this;
  }
}

const calc = new Calculator();

calc.setValue(10).add(5).multiply(2);

console.log(calc.result); 
console.log(calc.history);
