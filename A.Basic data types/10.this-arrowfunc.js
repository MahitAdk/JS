/*const user={
    name:"John",
    age:30,

    welcom:function(){
        console.log(`${this.name},welcome to website`);//This used to access variable in current context
        console.log(this)//Display all the context of object

    },
}

console.log(user.welcom());
user.name='Max'
console.log(user.welcom());

console.log(this);//Gives empty output
//Window is the global object of browser
//this works in context of objects only and function in current version

function ok()
{
   uks='Mahi'
   console.log(this.uks);
}*/

const con = ()=>
{
   uks='Mahi'
   console.log(this.uks);//The output will be empty
   //console.log(this);empty
   
}
//ok()

//Arrow function basics

const ad= (m,n)=>{
    return n+m
}

const adf= (m,n)=> (n+m)
const adfc= (m,n)=> ({usering:'MTV'})//Used for declaring objects inside functions
console.log(ad(5,6));