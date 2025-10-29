//Prototype gives us access to new keyword and it's working,classses,this keyword
//Arrow function can't access this
//Everything within javascript is an array including array itself,object has no parent
//Reference of prototype comes from null itself
//Propert with object is also present in array and string but might not be usable(property due to inheritance)
//Function is object and function as well

function mulb5(num){
    return num*5
}

mulb5(2);
mulb5.power=2
console.log(mulb5);
console.log(mulb5.power);//Since power is declared as 2
console.log(mulb5.prototype);//Retrun empty as no prtotype is present.Prototype also gives some internal properties

function sample(name,mark){
    this.name=name
    this.mark=mark
}
//Defining our own function within a prototype
sample.prototype.increment=function(mark){
    this.mark++;//Adding this will print the score in the current context i.e whichever function is calling it
}
//Function to print the incremented score
sample.prototype.print=function(){
    console.log(score);
}
const first=new sample('Mahit',28)//We need to use new keyword so that it can access prototype otherwise it gives error
const second=new sample('Mahi',27)
//Js takes constructor function using new keyboard

/*

Here's what happens behind the scenes when the new keyword is used:

A new object is created: The new keyword initiates the creation of a new JavaScript object.

A prototype is linked: The newly created object gets linked to the prototype property of the constructor function. This means that it has access to properties and methods defined on the constructor's prototype.

The constructor is called: The constructor function is called with the specified arguments and this is bound to the newly created object. If no explicit return value is specified from the constructor, JavaScript assumes this, the newly created object, to be the intended return value.

The new object is returned: After the constructor function has been called, if it doesn't return a non-primitive value (object, array, function, etc.), the newly created object is returned.

*/