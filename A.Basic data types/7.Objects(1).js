//Singleton  or object creation using classes
//Object.create this is the singleton method 
//Object literal
//Using symbol as key
const mysym=Symbol('A')
const base={
    name:'Hi',
    age:19,
    add:'Chitwan',
    lastdate: [1,3,4],
    [mysym]:'A'//If indexing not used,it behaves as a string
}

console.log(base.age);
console.log(base[age]);//If string is accessed take it as string
console.log(base[mysym]);//If symbol is accessed take it as symbol in this manner

//Access object

//update keys
base.lastdate=[2,3,9]

Object.freeze(base)//Vaalue in the object cannot be changed