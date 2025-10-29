//use extends keyword
class user{
    constructor(username)
    {
        this.username = username;
    }
}

class teach extends user{
    constructor(username,subject,mark){
        super(username);//We can directly use the parent class properties
        this.subject=subject;
        this.mark=mark;
    }
     obt_mark(){
        return this.mark;
    }
}

const here=new teach('Mahit','Maths',67)
console.log(here.obt_mark());
