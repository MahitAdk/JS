/*const prom =new Promise(function(resolve,reject){
    //Async task like db calls,cryptography,network call
    setTimeout(() => {
        console.log('Async completed')
        resolve();//connects resolve with .then
    }, 1000);
}) //Bluebird and q was used within promise before
//But native promises in node js are higher 

//Receiving the promise
//It can't be received directly, hence we use resolve method thus directly connecting it to .then () method
prom.then(function(){
    console.log('Promise resolved')
})

//Promise without variable

new Promise(function(resolve,reject){
    setTimeout(()=>{
        console.log('ASYNC 2')
        resolve();
    },1000)
}).then('Promise 2 achireved')

//3rd Promise
//Resolve with paramneters
const thirdprom=new Promise(function(resolve,reject){
    setTimeout(() => {
    resolve({username:"Mahit",age:'20'});//With parameters    
    }, 2000);
})

thirdprom.then(function(user){
    console.log(user);
})*/

const fourthpro=new Promise(function(resolve,reject){
    setTimeout(()=>{
        let error=false
        if(!error){
            resolve({username:'Mahit',Pass:'1234'})

        }
    },1000)
})

//We can't use variable to return the value,instead we use another .then() method below the first .then() method
//So that the value is passed from up to down
fourthpro
.then(function(user){
    console.log('user');
    return user.username
})
.then(function(username){
    console.log(username);
})
.catch((error)=>{
    console.log(error);
}).finally(()=>{
    console.log('Finally reject or resolve')
})

//Async await method:It is able to print the promise directly without using then and catch
//But it doesn't handle error and will throw an error,show we use try catch block to handle it 

//Fetch exectues first and then others as a special queue is created for fetch
const promiseFive = new Promise(function(resolve, reject){
    setTimeout(function(){
        let error = true
        if (!error) {
            resolve({username: "javascript", password: "123"})
        } else {
            reject('ERROR: JS went wrong')
        }
    }, 1000)
});

async function consumePromiseFive(){
    try {
        const response = await promiseFive
        console.log(response);
    } catch (error) {
        console.log(error);
    }
}

consumePromiseFive()

// async function getAllUsers(){
//     try {
//         const response = await fetch('https://jsonplaceholder.typicode.com/users')

//         const data = await response.json()
//         console.log(data);
//     } catch (error) {
//         console.log("E: ", error);
//     }
// }

//getAllUsers()

fetch('https://api.github.com/users/hiteshchoudhary')
.then((response) => {
    return response.json()
})
.then((data) => {
    console.log(data);
})
.catch((error) => console.log(error))

// promise.all
// yes this is also available, kuch reading aap b kro.