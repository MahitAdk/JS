//IIFE:Immediately Invoked Function Expression
(function chc() {
    console.log(`DB Connected`);//Named IIFE
})();//Apply semicolon to end context
    //One paranthesis for function definition and another for function execution
    //()()
    //Used to prevent pollution from global scope

    //With Arrow function
    (() => {
        //Code 
    })(/*Any parameter for which u declared variable in the function*/);