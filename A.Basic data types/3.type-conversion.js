let a = 1;
let b = '2';
//console.log(typeof(a));
//console.log(typeof(b));
c=String(b);
d=Number(a);

//console.log(c)//NULL Output:0
            //Undefined Output:NaN
            
            
//"33"=33
//33=NaN
//True=1 and False=0
//""=False if empty variable converted to bool
//"hd"=True if string holds some value



//*****************Operations***************************
let digit=3
let negdig=-digit
console.log(negdig)

//console.log("1"+2):12
//console.log(1+"2"):12
//console.log("1"+2+2):122
//console.log(1+2+"2"):32

//console.log(+true):1
//console.log(true+):gives error




//Types of data type

//Primitive data type:string,number,boolean,symbol,null,undefined,symbol
//Non primitive data type:object,array,Date,RegExp,Function
//Symbols return different value even if:a=symbol('12')===b=symbol('12')


//All  non primitive data type return object data type, for function=object function

//Stack:Primitive data type(get a copy of original value)Copy value can change
//Heap:Non Primitive data type(get a reference of Og value)Hence copy will also have same value as original