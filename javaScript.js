let num = [1,2,3,4,5];
console.log(num);
console.log(num.length);
let superheroes = ["spiderman", "thor", "krish"];
console.log(superheroes);
console.log(superheroes.length);
console.log(typeof(num));
console.log(typeof(superheroes));
console.log(num[2]);
console.log(num[7]);
num[0]=9;
console.log(num);
let res=" ";
for(let i=0; i<num.length; i++){
    res = res+ (num[i]+" ");
}
console.log(res);

for(let hero of superheroes){
    console.log(hero);
}

let marks = [85,97,44,37,76,60];
let avg=0;
for(let mark of marks){
    avg = avg + mark;
}
console.log("Average Marks is :-", (avg)/marks.length);  

let prices = [250,645,300,900,50];
let new_price = [];
for(let price of prices){
    let discount = price *(10/100);
    price = price - discount;
    new_price.push(price);

}
console.log(new_price);



let arr = Array(1,2,3);
console.log(arr);
arr.push(4,5,6);
console.log(arr);


const arr1 = ["Jarvis", "The", "Developer"];
console.log(arr1.slice(1,3));

console.log(arr1.toString());

console.log("Shifted or deleted element :- ",arr1.shift());


const arr2 = [1,4,9,16];
console.log(arr.map(x => x*2));

console.log(arr1.pop());

const arr3 = ["Jarvis", "The", "Developer"];
console.log(arr3.filter(word => word.length > 2));

console.log(arr3.length);

const arr4 = [1,2,3,4,5];
console.log(arr4.find(x => x==2));

console.log(arr4.includes(5));
console.log(arr4.reverse());

console.log(arr4.splice(0,1,10));

console.log(arr4.unshift(10));
console.log(arr4);

let myArr = [1,2,3];
console.log(myArr.concat(5,6,7));

let myArr1 = ["hii", "How", "Are", "You"];
console.log(myArr1.join("-"));

let myArr2 = [1,3,"a", "b", "c", "d"];
console.log(myArr2.sort());


//Regular Function 
function func(name, age){
    console.log("Regular Function" ,name ,age);
}
func("Shaloni", 21);

//Q1

function res(){
    console.log("Print")
}
res()

//Q2
const fun = ()=>{
    console.log("Arrow function")
}
fun()

//Q3
function info(first , last , age){
    console.log(first , last , " is ", age ," year old")
}
info("Shaloni", " Rajput", 21)