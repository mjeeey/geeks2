var user = {
    id:  1,
    name: "Qwerty"
}
for(var i of Object.keys(user)){
    console.log(i);
}

//for.. in - перебирает ключи обьекта
for(var key in user){
    console.log(user[i]);
}

//function - declaration
function printDelimeter(){
    conseole.log("-".repeat(70));
}
printDelimeter(); 

//function - expression
var sayHello = function (){
    console.log("Hello world");
}
sayHello();

function getCoffee(){
    var drinkName = prompt("What do you want to drink? hint: coffee").toLowerCase();
    if(drinkName === "coffee"){
        var variant = prompt("Waht kind of coffee do you want? black/with cream").toLowerCase();
        switch(variant){
            case "black":
            alert("one black coffe is here");
            break;
            case "with cream":
            alert("one coffee with cream is here");
            break;
            default:
                alert("we do not have that type of coffee");
        }
    }else{
        alert("sorry, we do not have that type of the drink");
    }
} 
getCoffee();

//ES6+
// var, let, const 
var number = 100 //hoisting - всплытие переменных, переменные объявленные через var всплывают в начало функции или глобального контекста, при этом их значение будет undefined
let number2 =2 // let и const не всплывают, их можно использовать только после объявления
const array = []
array.push("qwerty")
console.log(array);
// array = {} // TypeError: Assignment to constant variable. - нельзя перезаписать константную переменную, но можно изменять ее свойства, если это обьект или массив

//Функции с rest параметрами
function getAll(...nums){
    let sum = (nums.reduce((n1, n2)=>n1+n2));
    console.log(sum);
}
getAll(1,2,3,4,5,67,7,8,999,7543);

function convertUSD(usd, ...soms){
    console,log(usd, soms);
    return soms.map(som => som/usd);
}
console.log(conwertUSD(87, 1000,3456,6739459));