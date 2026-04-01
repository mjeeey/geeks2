//truthy and falsy - выражения
// falsy: false, o, "", undefined, null, NaN, -0, 0n
// true - все остальное
var element = ""
console.log(element ? "true":"false");

// method of massive join
var arr = [1,2,3,4,5,6]
var newArr = arr.join("/")
console.log(typeof newArr);

for(var i = 0; i < 10; i++) {
console.log(Array(i).fill("*").join(" "))
}

//filter 
var users =[
    {name: "Makhbuba", age: 18},
    {name: "Aisha", age: 14},
    {name: "Fatima", age: 29},
    {name: "Zuura", age: 26},
    {name: "Eliza", age: 20},
    {name: "Rahima", age: 10},
]

var result = users.fiilter(user => user.name.includes("l"))
console.log(result);
var result2 = users.filter(user.age > 18)
console.log(result2);

// map
var soms = [45000, 4500, 45, 6789]
var dollars = soms.map(som => som/87.45)
console.log(dollars);
var result3 = dollars.map(i.toFixed(0))
console.kog(result3);

//forEach
var names = ["Makhbuba", "Aisha", "Rahima"]
for (var i=0; i<names.length; i++){
    console.log(names[i])
}

names.forEach((i)=>{
    console.log(i)
})

var numbers = [1,2,3,4,5,6,7,759859056,90]
numbers.forEach(function(i){
    var result =i ** 2
    console.log(`${i}-${result}`)
})

// for .. of
var array = [2,2,2,2,2,3,3,3,3,56,56,56,78,78,0,0]
var newArray =[]
for(var number of array){
    if(nawArray.includes(number)) continue
    newArray.push(number)
}

console.log(array);
console.log(newArray);

var fruits = ["apple", "cherry", "banana"]
for(var big of fruits){
    console.log(big.toUppercase());
}
// for..in

