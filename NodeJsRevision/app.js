// let http=require('http')

// http.createServer(function(req,res){
//     res.writeHead(200,{'Content-Type':'text/plain'});
//     res.end('Hello World');
// }).listen(8080);

// console.log('This example is different!');
// console.log('The result is this')


// const os=require('os');
// console.log(os.platform());

// const express=require('express');
// const app=express()
// app.get('/',(req,res)=> res.send('Hello World'));
// app.listen(8080);

// console.log('Hello from NojeJS!')

// const fs=require('fs');

// fs.readFile('myfile.txt','utf8',(err,data)=>{
//     if(err){
//         console.error('Error reading file:'+err);
//         return;
//     }
//     console.log('File content:'+data);
// });

// console.log('Reading File...(this runs first!)')


// const http=require('http')
// http.createServer((req,res)=>{
//     res.writeHead(200, {'Content-Type':'text/plain'});
//     res.end('Hello World!')
// }).listen(8080);

const http=require('http')

http.createServer((req,res)=>{
    res.writeHead(200,{'Content-Type':'text/html'});
    res.end('hello Sahil');
}).listen(8080);