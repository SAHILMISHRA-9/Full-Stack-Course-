// Blocking code example
console.log('Start  of blocking code');
const data= fs.readFileSync('myfile.txt','utf8');
console.log('Blocking operation completed');

// Non-blocking code examples
console.log('Start of non-blocking code');

const fs=require('fs')

console.log('Before file read');

fs.readFile('myFile.text','utf8',(err,data)=>{
    if(err) throw err;
    console.log(data);
})
console.log('After file read')