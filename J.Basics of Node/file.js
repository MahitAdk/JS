//File -> read,create,update,delete
//File must be in path that is specified by the output i.e in this case within JS folder and outside the basic of node folder

//read                            create                update                           delete
//readFileSync()                  openSync,w           append/writeFileSync              unlinkSync()

let fp = require("fs");
//Reading a file
// console.log(fp.readFileSync("abc.js"));//In binary format
//Creating a new file 
//let bu=fp.openSync("abc.txt","w")
//Writing in the file
//fp.writeSync(bu,"Hello world");//If  file is not there it will create new, if already it will remove existing value to add new ones
//update
//fp.appendFileSync("abc.txt","newly added text")

//folder
//create folder        read                     delete
//mkdirSync            readdirSync()            rmdirSync()

fp.mkdir("Yo js bhitra naya folder ho")
//creeate file within a folder and also write in it
fp.writeFileSync("Yo js bhitra naya folder ho/new.js","It is new one ")

//Reading data from a folder and removing all the content within it
let conte=fp.readdirSync("Yo js bhitra naya folder ho")
//removing all the files within this folder
for(let i=0;i<conte.length;i++)
{
  fp.unlinkSync("Yo js bhitra naya folder ho/"+conte[i])//Remove all the content of the folder
}
//Delete a folder
fp.mkdirSync("Yo js bhitra naya folder ho")

//fp.existsSync()//Returns true if the file path is true and exists otherwise false
//fp.lstatSync(__dirname+"file.js")//Check if the path is of file or folder

