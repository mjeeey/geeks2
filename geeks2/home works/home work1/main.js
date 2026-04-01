var surname = prompt("write there your surname:")
var name = prompt("Write there your name:")
var age = Number(prompt("Write there your age:"))

if( age >= 18 && age <= 50){
    console.log("Hello, " + name + "" + surname);
}else if(age<18){
    console.log("Hi " + name);
}else if(age>50 && age<80){
    console.log("Welcome, " + name + "" + surname + "!" );
}else{
    console.error("error!")
}