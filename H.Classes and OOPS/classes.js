class user {
    constructor(username,age,email,password){
        this.username = username;
        this.age = age;
        this.email = email;
        this.password=password
    }

      getpass() {
        return this.password;
    }//Similarly many more methods can be added within  classes
}
const use=new user('user1','20','user1@gmail.com','password123');
console.log(use.getpass())

//Doing same task without classes
//behind the scene

function User(username, email, password){
    this.username = username;
    this.email = email;
    this.password = password
}

User.prototype.encryptPassword = function(){
    return `${this.password}abc`
}
User.prototype.changeUsername = function(){
    return `${this.username.toUpperCase()}`
}


const tea = new User("tea", "tea@gmail.com", "123")

console.log(tea.encryptPassword());
console.log(tea.changeUsername());
