//Object Literal
const con={
    username:'Mahit',
    isLoggedin:true,
    loginsession:9,

    user_detail:function(){
        console.log(`username=${this.username}`);
    }
}
console.log(user.username);
console.log(user.user_detail());

//Constructor Function

const naya=new Promise()
//new creates naya empty object called instance
//Constructer function new le grda call hunxa
//this keyword inject argument into new
//we get the value of this keyword from the constructor function

function User(username, loginCount, isLoggedIn){
    this.username = username;
    this.loginCount = loginCount;
    this.isLoggedIn = isLoggedIn

    this.greeting = function(){
        console.log(`Welcome ${this.username}`);

    }

    return this
}
const userOne = new User("hitesh", 12, true)
const userTwo = new User("ChaiAurCode", 11, false)
console.log(userOne.constructor);//.constructer is the reference to function itself
//console.log(userTwo);
//instance of is used to check if the instance currently being used is similar 