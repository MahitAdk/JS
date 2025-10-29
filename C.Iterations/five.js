//For each loop

const att=['js','php','java','C']
//Since it is a callback function,it won't contain any name
//att.forEach(function(item){
    //console.log(item)
//})

//With arrow function

//att.forEach((item)=>{
    //console.log(item)
//})

//Passing function directly in the loop

//function print(item){
    //console.log(item)
    //}

//att.forEach(print)    

//att.forEach((item,index,array)=>{
    //console.log(item,index,array) Return index of item with complete array for each line
//})

const myCoding = [
    {
        languageName: "javascript",
        languageFileName: "js"
    },
    {
        languageName: "java",
        languageFileName: "java"
    },
    {
        languageName: "python",
        languageFileName: "py"
    },
]

myCoding.forEach( (item) => {
    
    console.log(item.languageName);
} )