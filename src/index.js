'use strict';

// 1. Напишіть конструктор для створення об’єкта Country (title – назва країни, capital – столиця, population – населення, area – площа).
function Country(
  title = 'Ukraine',
  capital = 'Kyiv',
  population = 35,
  area = 603628,
) {
  this.title = title;
  this.capital = capital;
  this.population = population;
  this.area = area;
  // 2. У цьому конструкторі створіть метод showCountry(), який повертає всю інформацію про країну в одному рядку.
  this.showCountry = function () {
    return `Title: ${this.title}; capital: ${this.capital}; population: ${this.population} mln.; area: ${this.area} km^2.`;
  };
}

//3. Створіть за допомогою конструктора дві країни (на ваш вибір) з усіма необхідними властивостями. Можна використовувати значення за замовчуванням.
const ukraine = new Country();
const spain = new Country('Spain', 'Madrid', 49.3, 506030);

// 4. Напишіть функцію, яка в циклі виводитиме всі властивості об’єкта, крім методів, у консоль у форматі key: value.
/**
 * 
 * @param {object} obj 
 */
function showAllProperties(obj) {
  for (let key in obj) {
    if (typeof obj[key] !== 'function') {
      console.log(`${key}: ${obj[key]}`);
    }
  }
}

//5. Перевірка методу showCountry та функції showAllProperties. Об’єкт має передаватися у функцію як параметр.
console.log(ukraine.showCountry());
console.log(spain.showCountry());
console.log(
  '///////////////////////////////////////////////////////////////////////',
);
showAllProperties(ukraine);
console.log(
  '///////////////////////////////////////////////////////////////////////',
);
showAllProperties(spain);
