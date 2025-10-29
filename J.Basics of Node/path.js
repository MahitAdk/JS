let path=require("path")

//creating multiple folder and files at a time
for(let i=1;i<=10;i++)
    {
      let makenewfilfol=`created-${i}`
      fp.openSync("makenewfilfol","w")
      fp.mkdirSync(makenewfilfol)
    }


    //path.join()
    let pat=path.extname(path.join(__dirname,"abc.js"))//gives the extension
    let name=path.basename(path.join(__dirname,"abc.js"))//File name abc,only dirname would give the folder's name