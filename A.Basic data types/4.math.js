const score=400
//console.log(score)

const balance=new Number(100)
//console.log(balance)//No output wil be given

//Number methods
//console.log(balance.toString().length)
//console.log(balance.toFixed(2));


const othernum=23.9449
//console.log(othernum.toPrecision(3));//Precise value and priority given before decimal


hund=1000000
//console.log(hund.tolocateString());//By default in US system

//--------------------------------------------Maths----------------------------------------------------

//console.log(Math);//Gives object
//console.log(Maths.abs(-3));
//console.log(Maths.round(4.334));
//console.log(Maths.ceil(4.334));//5
//console.log(Maths.floor(4.334));//4
//console.log(Maths.min(4,3,6,7,9));
//console.log(Maths.max(4,3,6,7,9));

console.log(Math.random());//Value always btwn 0 and 1
console.log(Math.floor((Math.random()*10)+1));//To get min value 1 & 1 added to avoid 0 in cases like 0.1
//To avoid 0

Math.floor(Math.randon()*(max-min+1))+min//+1 is added to avoid 0 and min added to avoid the above case