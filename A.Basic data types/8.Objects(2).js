//By using classes

const person =new Object()
person.name='Mahit'
person.age=20;
//Nested object

pm={
    cm:{
        dm:{
            qa:'Hi'
        }
    }
}

console.log(pm.cm.dm);


//Combine multiple objects to one

const obj1={1:'a', 2:3}
const obj2={3:'b',4:8}

const obj3=Object.assign(obj1,obj2)  //Object.Assign(target,source)
//For convinence target is assigned to {} i.e empty object

//Industrial practice for above
const on43={...obj1,...obj2}//Similarly used in function when one parameter need to handle multiple value

//Printing all value and keys in the object separately
//Returns output as array
Object.keys(person)
Object.values(person)
Object.entries(person) //returns array of key value pairs

console.log(person.hasOwnProperty('Name'));//Check if a property exists in class or not

//Destructuring of object
const Course={
    Name:'Physics',
    Code:'f223',
    Credit:4.0
}

const {Name:Itenary}=Course
console.log(Name);
console.log(Itenary);//Both the name and itenary give the same output

//Basic of API i.e JSON. It is nothing but object but without any name
/*{
    name:"Mahit",
    ag : 20
}*/

//API can also be in the form of array
[
    {},
    {},
    {}
]