const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');
const mysql2 = require('mysql2');

const app = express();

//Configurações básicas do express
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));



const mysql = require('mysql2');

//conexão com o banco de dados
const connection = mysql.createConnection({
    host: 'localhost', //seu host
    user: 'root', //seu usuario sql
    password:'MatheusRyan05@', //senha do sql
    database:'aula2910' //nome do database
})

connection.connect(err=>{
    if (err){
        console.error('Erro ao conectar ao MySQL:', err.menssage);
        return;
    }
    console.log('Conexão com MySQL estabelecida com sucesso!')
});