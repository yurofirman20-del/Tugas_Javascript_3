function groupBy(arr, key) {
  const result = {};

  for (const item of arr) {
    if (item[key] === undefined || !(key in item)) {
      continue;
    }

    const value = item[key];

    if (!result[value]) {
      result[value] = [];
    }

    result[value].push(item);
  }

  return result;
}

const users = [
  { name: 'Andi', role: 'admin' },
  { name: 'Budi', role: 'user' },
  { name: 'Citra', role: 'admin' },
  { name: 'Dina' }
];

console.log(groupBy(users, 'role'));