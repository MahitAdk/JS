let mont=new Date()
//console.log(mont.toDateString());
//console.log(mont.toLocaleDateString());
//console.log(typeof mont);


//All format convert date to a certain format and remove certain information


let newdate=new Date(2024,2,28,5,2)//("2023-02-24") this is for YY/MM/DD format and indexing starts from 1
//console.log(newdate.toDateString());//To date string only displays till date
//console.log(newdate.toLocaleString());//To local date string can display till second

//let timestamp=Date.now;
//console.log(timestamp);//Time stamp is used for exact and precise time
//console.log(newdate.getTime());//Retrun exact time in millisecond

//Converting into seconds from milliseconds
//console.log(Math.floor(Date.now()/1000));

newdate.toLocaleString('default')//To define date properties
{
    weekday:"long"
}