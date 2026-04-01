// var n1 = Number(prompt("n1"));
// var n2 = Number(prompt("n2"));
// alert(n1 + n2); //промт всегда воспринимает инфу как строчную
// // поэтому указывем что нужно пистать числа

//alert и prompt блокируют код ниже

var number = 12;
var newNumber = number.toString()
console.log(typeof newNumber);
// меняем типы данных от string to number etc. 

// Логические операторы: &&- и and ||- или
//&& true && true && false работает до тех пор пока не встретится false
// || false || false || true работает до тнх пор пока не встретится true

// var userINN = prompt("Введите свой персональный номер:")
// var firstNum = Number(userINN[0]);
// if((firstNum === 0 || firstNum === 1 || firstNum === 2) && userINN.length === 14){
//     console.log("Ваш персональный номер найден");
// }else{
//     console.log("Ваш персональный номер не найден");
// }

// switch...case
var text = ("1")
switch(text){
    case "1":
        console.log("цифра 1");
        break;
    case "2":
        console.log("цифра 2");
        break;
    default:
        console.error("error");       
}
//ввиде иф элсе
// var text = ("1")
// if(text === 1){
//     console.log("1");
// }else if(text === 2){
//     console.log("2"); 
// }else{
//     console.error("error")
// }

var day = ""
switch(new Date().getDay() + 1){
    case 1:
        day ="Monday"
        break;
    case 2:
        day ="Tuesday"
        break; 
    case 3:
        day ="Thirthday"
        break; 
    case 4:
        day ="Wednesday"
        break;            
    case 5:
        day ="Friday"
        break; 
    case 6:
        day ="Saturday"
        break;
    case 7:
        day ="Sunday"
        break;   
    default:
    console.log("такой день не существет");            
}
console.log("day");

//null - нулевой тип данных
var login = null
console.log(typeof login); //разработчик сам присваевает значение или данные

//underfined - неопределенный тип данных
let age;
console.log(typeof age); //единственный тип данных куда жаваскрипт примсваивает данную самостоятельно

// object -  комплексный тип данных 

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
    isMarried: false
}
console.log(user);
console.log(user.phoneNumber);

//методы объектов

// добавление 
user.course = "Job agentur"
console.log(user);
//удаление
delete user.phoneNumber
console.log(user);

// изменение
user["isMarried"] = true
console.log("user");




// var user2 = new Object( name = "Zholdoshbaeva Makhbuba");
