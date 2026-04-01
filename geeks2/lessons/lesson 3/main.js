// NaN - not a number - это не тип данных
var text = "qwerty"
var num = 90
var moth = text/num
console.log(moth);

var text1 = true //1
var num1 = 90
var moth1 = text1/num1
console.log(moth1);
// antwort ist 90

var text2 = false //0
var num2 = 90
var moth2 = text2/num2
console.log(moth2);
// antwort ist 0

 // this
 var user = {
    name: "Makhbuba", 
    surname: "Zholdoshbaeva" ,
    phoneNumber: 222250507 ,
    age: null ,
    address:{
        city: "Osh" , 
        street: "Uzgen" ,
        dom: undefined
    } ,
    isMarried: false,
    showInfo(){
        function info(){
        console.log (`${this.name} ${this.surname}`)
    }
        //console.log (`${user.name} ${user.surname}`)
        info()
    }
}
user.showInfo();

// begint, symbol - типы данных
 var n =98n
 console.log(typeof n);

 /**
  классы операторов:
  1) унарные - +(не математическое действие), !(не), -(отрицательное число)
  2) бинарные - "-" , "+" , "/" , "*" , "**"
  3) тернарные
  */

  var number = 8
//   if(number > 10){
//     consolre.log("Число больше 10");
//   }else{
//     console.log("Число меньше или равно 10")
//   }
  //более читабельнее и компактнее
  console.log( number > 10 ? "Число больше 10": "Число меньше или равно 10");


var age = +(prompt("age"))
    //   if(age > 18){
    //     console.log("Вход разрешен");
    //   }else{
    //     console.log("Вход запрещен");
    //   }

console.log(age >= 18 && age <55 ? "Вход разрешен":"Вход запрещен");

// array - массивы

var array = ["qwerty", 123456, true, false, null, undefined, {text: "Makhbuba"}]
console.log(array);
// индексы
console.log(array[3]);
console.log(array[6]);
console.log(array[0][3]);

//методы массива
var numbers = [1, 2, 3478, 34, 56, 789];
numbers.push(32, 245)
console.log(numbers);
var lastNumber = numbers.pop()
console.log(lastNumber);
numbers.unshift(5789)
// console.log(numbers.sort()); //сравнивает только первые цифры и сортирует таким образом
numbers.sort((a,b)=>{
    return a-b
});
console.log(numbers);
console.log(Array.isArray(numbers));
//antwort ist true oder false richtig und falsh
 var object ={}
 var arr =Array.from(object)
 console.log(arr) // превращает объект в массив

 var matrix = [
    [1 , 2, 3],
    [4, 5, 6],
    [7, 8, 9]
 ]
 console.log(matrix[1][2]);

 //цикл while
 var i = 0
 while(i <= 100){
    console.log(i);
    i++
 }
 //i++ -переменная короткого обновления
 //i+=1, i= i+1
 var fruits = ['banana', "apple", "melon", "cherry", "orange"]
var fruit ="melon"
var i = 0 
while(i < fruits.length){
    if(fruits[i] === fruit) console.log("fruit found on index", i);
    i++ 
}
// цикл for
var names = ["Makhbuba", "Aisha", "Eliza", "Zuura", "Rahima", "Fatima"]
var blacklist = ["Makhbuba", "Aisha", "Eliza"]
for(var i = 0; i< names.length; i++){
    if(blacklist.includes(names[i])){
        console.warn(`${names[i]} in blacklist`)
        continue
    }
   console. log(`welcome, dear guest ${names[i]}`);
}





  
