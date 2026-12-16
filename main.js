console.log("=== Типи даних ===");

const number = 100;
const text = "Hello JavaScript";
const isActive = true;
const games = ["Minecraft", "Terraria", "Rust"];

const user = {
    name: "Dmytro",
    nickname: "Astral_time"
};

console.log(number, typeof number);
console.log(text, typeof text);
console.log(isActive, typeof isActive);
console.log(games, typeof games);
console.log("Масив:", Array.isArray(games));
console.log(user, typeof user);


// Переприсвоєння та мутація

console.log("\n=== Переприсвоєння та мутація ===");

let score = 100;

console.log("До переприсвоєння:", score);

score = 200;

console.log("Після переприсвоєння:", score);

console.log("До мутації:", user.nickname);

user.nickname = "Player";

console.log("Після мутації:", user.nickname);


// Форматування числа

console.log("\n=== Форматування числа ===");

const price = 199.567;
const formattedPrice = price.toFixed(2);

console.log("Результат:", formattedPrice);
console.log("Тип:", typeof formattedPrice);


// Некоректне числове перетворення

console.log("\n=== NaN ===");

const invalidNumber = Number("Hello");

console.log("Результат:", invalidNumber);
console.log("Перевірка:", Number.isNaN(invalidNumber));

// Number і BigInt не можна додавати напряму,
// оскільки це різні числові типи.
// Вираз 10 + 1n спричинить TypeError.


//   Арифметика BigInt

console.log("\n=== BigInt ===");

const bigNumber = 123n;
const result = bigNumber + 1n;

console.log("Результат:", result);
console.log("Тип:", typeof result);
console.log("Перевірка:", result === 124n);
