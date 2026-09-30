const express = require('express')
const cors = require('cors')
const mysql = require('mysql2')

const app = express()

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'employee'
})

app.get('/',(req,res)=>{
    const sql = 'select * from studtable';
    db.query(sql,(err,result)=>{
        if(err){
            console.log(err)
        } else {
            res.json(result)
        }
    })
})

app.post('/create',(req,res)=>{
    const sql = 'insert into studtable(name,email) values (?,?)';
    db.query(sql,[req.body.name,req.body.email],(err,result)=>{
        if(err){
            return res.json("Error")
        } else {
            return res.json(result)
        }
    })
})

app.put('/update/:id',(req,res)=>{
    const sql = 'update studtable set `name`=?,`email`=? where id=?';
    db.query(sql,[req.body.name,req.body.email,req.params.id],(err,result)=>{
        if(err){
            return res.json("Error")
        } else {
            return res.json(result)
        }
    })
})

app.delete('/student/:id',(req,res)=>{
    const sql = 'delete from studtable where id=?';
    db.query(sql,[req.params.id],(err,result)=>{
        if(err){
            return res.json("Error")
        } else {
            return res.json(result)
        }
    })
})

app.listen(8081,()=>{
    console.log("Your server is running on 8081")
})