coun=['Nepal','India']
city=['nyc','Paris']
//console.log(coun.length);

heroes=['Iron Man','Batman']
heropower={
    'Iron Man':'Repulsor',
    'Batman':'Gadgets',

    getBatmanpower:function(){
        console(`Batman=${this.Batman}`)
    }
}
//Adding user made property to the object
Object.prototype.mahi=function(){
    console.log('Hello, I am Mahi')
}//But prototype of array won't have access to this function as it is a object prototype
console.log(heropower.mahi());

//Inheritance

const User = {
    name: "chai",
    email: "chai@google.com"
}

const Teacher = {
    makeVideo: true
}

const TeachingSupport = {
    isAvailable: false
}

const TASupport = {
    makeAssignment: 'JS assignment',
    fullTime: true,
    __proto__: TeachingSupport
}

Teacher.__proto__ = User

// modern syntax
Object.setPrototypeOf(TeachingSupport, Teacher)

let anotherUsername = "ChaiAurCode     "

String.prototype.trueLength = function(){
    console.log(`${this}`);
    console.log(`True length is: ${this.trim().length}`);
}

anotherUsername.trueLength()
"hitesh".trueLength()
"iceTea".trueLength()