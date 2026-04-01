var sturbucks ={
    toDrink: {
        coffee: {
        typeOfCoffe:{
            first: "capuchino" ,
            second: "latte",
            third: "espresso" ,
            fourth: "americano" ,
            fiveth: "capuchino2x" ,
            sixth: "latte2x" ,
            seventh: "espresso2x" ,
            eighthAmericano2x: false ,
            nineth: null
        }
    },
    tee: {
        tenth: "Black Tee" , 
        eleventh: "Green Tee" , 
        teeWithFruits:{
            twelfth: "Lemon Tee" , 
            thirteenth: "Strawbwrry Tee" ,
            fourteenth: "Blackberry Tee" ,
        }    
    }
    }
}
console.log("sturbucks");

delete sturbucks.coffee.nineth
console.log("sturbucks");

sturbucks.toDrink.tee.teeWithFruits.fiveteenth = "Orange Tee"
console.log("sturbucks");
 sturbacks["eighthAmericano2x"] = true
console.log("sturbucks");


