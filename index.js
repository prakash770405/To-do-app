const express=require("express");
const mysql=require("mysql2");
var methodOverride = require('method-override')
const app=express();

app.set("view engine","ejs");
app.use(express.static("public"));
app.use(methodOverride('_method'))
app.use(express.urlencoded({extended: true}));

const connection=mysql.createConnection({
    host: "localhost",
    user: "root",
    database: "todo",
    password: "prakash@123"
});

app.listen(8080,(req,res)=>{
    console.log("app is listening on port 8080");
})

//----------------------------------------------------index route to show all todo list

app.get("/todo",(req,res)=>{
    
let q=`SELECT *FROM tasks`;     
    try{
        connection.query(q,(err,result)=>{
            if(err) {throw err;}
            res.render("index.ejs",{result});
            });
    }
    catch(err){
        console.log(err);
    }
})
//---------------------------------------------------add new list route

app.get("/todo/add",(req,res)=>{
    res.render("addlist.ejs");
})

app.post("/todo/add",(req,res)=>{
    let q1=`insert into tasks(list) values(?)`;    
    let result=req.body.list;
    let add=[`${result}`];
     
    try{
        connection.query(q1,[add],(err,result)=>{
            if(err) {throw err;}
            res.redirect("/todo");
            });
    }
    catch(err){
        console.log(err);
    }
})

//------------------------------------------------delete route
app.delete("/todo/:id/delete",(req,res)=>{
    let listToDelete = req.params.id;
    console.log(listToDelete);
    let q3=`DELETE FROM tasks WHERE list='${listToDelete}'`;    

    try{
        connection.query(q3,(err,result)=>{
            if(err) {throw err;}
            res.redirect("/todo");
            });
    }
    catch(err){
        console.log(err);
    }

})