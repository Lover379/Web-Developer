// 2.1
function toCamel(str) {
  let parts = str.split("-");
  let res = parts[0];
  for (let i = 1; i < parts.length; i++) {
    res += parts[i].at(0).toUpperCase() + parts[i].slice(1);
  }
  return res;
}

console.log("=== 2.1 ===");
console.log(toCamel("background-color"));
console.log(toCamel("border-top-width"));
console.log(toCamel("font-size"));


// 2.2
let arr = [9, 8, 7, 6, 5, 4, 3, 2, 1];
let copy1 = arr.slice();
let copy2 = [...arr];

copy1.reverse();
copy2.sort(function (a, b) { return b - a; });

console.log("=== 2.2 ===");
console.log("исходный: " + arr);
console.log("копия1 (slice + reverse): " + copy1);
console.log("копия2 (spread + sort): " + copy2);


// 2.3
let dict = {
  en: { привет: "hello", собака: "dog", дом: "house", книга: "book" },
  de: { привет: "hallo", собака: "hund", дом: "haus", книга: "buch" },
  fr: { привет: "bonjour", собака: "chien", дом: "maison", книга: "livre" },
};

function translate(text, lang) {
  let words = text.toLowerCase().split(" ");
  let result = "";
  for (let i = 0; i < words.length; i++) {
    let w = dict[lang][words[i]];
    if (w == undefined) w = words[i];  // если слова нет в словаре - оставляем как есть
    result += w + " ";
  }
  return result;
}

console.log("=== 2.3 ===");
console.log(translate("Привет собака дом книга", "en"));
console.log(translate("Привет собака дом книга", "de"));
console.log(translate("Привет собака дом книга", "fr"));


// 2.4
let week = {
  1: "понедельник",
  2: "вторник",
  3: "среда",
  4: "четверг",
  5: "пятница",
  6: "суббота",
  7: "воскресенье",
  getToday: function () {
    let d = new Date().getDay();
    if (d == 0) d = 7;  // в getDay воскресенье это 0, а у нас 7
    console.log("сегодня " + week[d]);
  }
};

console.log("=== 2.4 ===");
week.getToday();


// 2.5
let person = {
  director: "Иванов",
  programmer: "Петров",
  accountant: "Сидорова",
  guard: "Смирнов",
};

let person2 = Object.assign({}, person);
person2.director = "Кузнецов";
person2.programmer = "Попов";
person2.accountant = "Соколова";
person2.guard = "Лебедев";

console.log("=== 2.5 ===");
console.log(JSON.stringify(person, null, 2));
console.log(JSON.stringify(person2, null, 2));


// 2.6
let predmety = {
  spisok: "математика, физика, информатика, история",
  add: function (p) {
    let a = this.spisok.split(", ");
    if (a.indexOf(p) == -1) {
      a.push(p);
      this.spisok = a.join(", ");
      console.log("добавили: " + p);
    } else {
      console.log(p + " уже есть");
    }
  },
  del: function (p) {
    let a = this.spisok.split(", ");
    let i = a.indexOf(p);
    if (i != -1) {
      a.splice(i, 1);
      this.spisok = a.join(", ");
      console.log("удалили: " + p);
    } else {
      console.log(p + " нет в списке");
    }
  }
};

console.log("=== 2.6 ===");
console.log(predmety.spisok);
predmety.add("химия");
predmety.add("химия");
predmety.del("история");
predmety.del("астрономия");
console.log(predmety.spisok);
