console.log("Hello World!");
// comments just strings
/*
a
lot
of
comments blocks
* */
//Переменные в js
var book  = "Martin Iden"
console.log(book);

//camelcase

var nameAndSurname = "Makhbuba Zholdoshbaeva"
console.log(nameAndSurname);

//Типы данных
//String - текстовый тип данных
 var name = "Makhbuba";
 console.log(typeof name);

 var group = 'PMI'
var number = "2-24"
//конкатенация
console.log(group + number);

console.log(book.length);
console.log(book.toUpperCase());
console.log(nameAndSurname.toLowerCase());
console.log("-".repeat(50));

//number - числовой тип данных

var secondNumber = 90;
console.log(typeof secondNumber);

var number3 = '90';
console.log(typeof number3);
//методы чисел
var nu1=45
var num2=15
console.log('45 = 15', nu1 + num2);
console.log('45 - 15', nu1 - num2);
console.log('45 * 15', nu1 * num2);
console.log('45 / 15', nu1 / num2);
console.log('45 % 15', nu1 % num2);
console.log('45 ** 15', nu1 ** num2);

console.log("средний возраст группы ПМИ-2-24" (18+18+18+20+20+21+18+18)/8 +"year")

//знаки сравнения: >, <, <=, >=, !==
var n1 = 90
var n2 ="90"
console.log(num1 == num2); //нестрогое равно
console.log(num1 === num2); //строгое равно

var word1 = prompt("Введите первое слово")
var word2 = prompt("Введите второе слово")

//Типы данных: true or false выведет
// if, else if, else - условные конструкции
if(word1.length > word2.length){
    console.log("слово" + word1 + "длиннее чем" + word2);
}else if(word2.length > word1.length){
    console.log("слово" + word2 + "длиннее чем" + word1);
}else if(word1.length === word2.length){
    console.log("слово" + word2 + "и, слово" + word1 + "равны");
}else{
    console.error("something is uncorrect")
}
