let inpuArr=Process.argv.slice(2)//Argv will take two value,first being the script name and second being the input file name
//so we slice the input to take second imput directly that will be returned as array
//console.log(inpuArr)
let fs=require("fs")
let path=require("path")
//node main.js tree "directorypath"
//node main.js organize "directorypath"
//node main.js help
let helpobj=require("./commands/help")//Import help related modules from help.js file
let command=inpuArr[0]//Since the command of node comes in the first
//let type=utility{inside various type of file separated by type and further divdided into various types of extension}
switch(command){
    case "tree":
        tree(inpuArr[1])
        break;
    case "organize":
        organize(inpuArr[1])
        break;
    case "help":
        helpobj.helpkey()
    default:
        console.log("Please input correct command");
        break;
}

function tree(dirpath){
    let despath;
    if(dirpath===undefined)
    {
        treehelper(process.cwd())
        //console.log('Enter the directory path');
        return;
    }
    else{
        let existpath=fs.existsSync(dirpath)
        if(existpath)
        {
            
            treehelper(dirpath)
        }
        else{
            console.log('Enter the directory path');
            return;
        }
    }

    organizehelper(dirpath,despath)
    
}

function treehelper(dirpath,indent)
{
    //is file or folder
    let isfile=fs.lstatSync(dirpath).isFile
    if(isfile==true)
    {
        let pathname=path.basename(dirpath)
        console.log(indent+"" +filename);
    }
    else{
        letdirname=path.basename(dirpath)
        console.log(indent+"____"+dirname);
        let children=fs.readdirSync(dirpath)
        for(let i=0;i<children.length;i++){
            let chilfpath=path.join(dirpath,children[i])
            treehelper(childpath,indentpath+"\t")
        }
    }
    
}

function organize(dirpath){
    //console.log("Tree path has been obtained",dirpath)
    //1.Input=directory path given
    let despath;
    if(dirpath===undefined)
    {
        console.log('Enter the directory path');
        return;
    }
    else{
        let existpath=fs.existsSync(dirpath)
        if(existpath)
        {
            //2.create=organized files->directory
             despath=path.join(dirpath,"organized files")//Since files could already exist,we check to make sure it doesn't exist
            if(fs.existsSync(despath)===false){
            fs.mkdirSync(despath)
            }
        }
        else{
            console.log('Enter the directory path');
            return;
        }
    }

    organizehelper(dirpath,despath)
    
}

function organizehelper(src,dest){
    //3.identify category of all the files present in that directory
    let children=fs.readdirSync(src)
    //console.log(children);
    
    for(let i=0;i<children.length;i++)
    {
        let childaddress=path.join(src,children[i])
        let isfile=fs.lstatSync(childaddress).isFile()
        if(isfile)
        {
            //console.log(childaddress[i]);
            let category=getcategory(childaddress[i])
            console.log(childaddress[i]+"belongs to="+children);
            sendfiles(childaddress,dest,category)
        }

    }
}

function sendfiles(srcFile,dest,category){
    let categorypath=path.join(dest,category)
    if(fs.existsSync(categorypath)===false){
        fs.mkdirSync(categorypath)
    }
    let pathname=path.basename(srcFile)
    let destfilepath=path.join(categorypath,filename)
    fs.copyFileSync(srcFilePath,destfilepath);
}

function getcategory(name){
     let ext=path.extname(name)
     console.log(ext);
     ext=ext.slice(1)

     for(let type in types)
    {
        let carraytype=types[type]
        for(let i=0;i<carraytype.length;i++)
        {
            if(ext===carraytype)
            {
                return type
            }
        }
        return "others"
     }
     
}

//Implementation of help function
function help(){
    //node main.js tree "directorypath"
//node main.js organize "directorypath"
//node main.js help
}

//Create separate files for each function and place all the related functions accordingly
//It can be accessed:
/*This inside help file
module.exports={
helpkey:helpFn
}
*/ 
