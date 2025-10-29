//It is being called using .call but is also being removed very soon
//Refer to the ss from call and this lec for more info
function intrio(user){
    this.user=user;
    console.log('called');
}

function userdet(username,email,age){
    intrio.call(this,username)//Even after the call method,the function is being removed from call stack
    this.email=email//immediately,after the call has been made. 
    this.age=age//Hence we will use this keyword to refer to the current object
}

const user1=new userdet('user1','user1@gmail.com',25);
console.log(user1);
