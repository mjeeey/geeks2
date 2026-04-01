var toDrink =['milk', 'beer', 'beer', 'milk', 'milk']
var drink1 ="milk"
var drink2 = "beer"
var i = 0 
while(i < toDrink.length){
    if(toDrink[i] === drink1){
        console.log("good", i); 
    }else if(toDrink[i] === drink2){
    console.log('bad');
}else{console.error("error")}
i++ 
}

 for(var i = 0; i <= 100; i++){
    if(blacklist.includes(names[i])){
        console.warn(`${names[i]} in blacklist`)
        continue
    }
   console. log(`welcome, dear guest ${names[i]}`);
}  

for (var i = 1; i <= 100; i++) {
    if(i % 3 === 0 && i % 5 === 0) {
        console.log("FizzBuzz");
    }else if (i % 3 === 0) {
        console.log("Fizz");
    }else if (i % 5 === 0) {
        console.log("Buzz");
    }else {
        console.log(i);
    }
}
// %  деление без остатка