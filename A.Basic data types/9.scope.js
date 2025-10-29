function one()
{
    const a='M'
    function two() {
        const b='jk'
        console.log(a);
        
    }
    console.log(b);
    
    two()
}

one()//In nested function, inner func can access all the outer function element 

//Another interesting point
abc(6)
function abc(num1){
        return num+1
}
abc(6)//This can run in both ways

vr(3)//Wrong
function def(num1){
    return num+2
}
let vr=def(num)
vr(3)//Only be declared downside when declared through variable