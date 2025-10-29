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

// Rota Principal(Página do formulario)
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'))
})

//Rota para receber o POST do formulário
//aqui eu faço o caminho que os dados do formulario vão percorrer até o SQL
app.post('/salvar', (req,res)=>{
    const { nome, email, telefone } = req.body; //HTML
    const sql = 'INSERT INTO contatos (nome, email, telefone) VALUES (?, ?, ?)'; //SQL
    connection.query(sql,[nome, email, telefone], (err)=>{
        if (err) {
            console.error('Erro ao inserir dados:', err.message);
            return res.send('❌ Erro ao salvar no banco');
        }
        res.send('✅ Dados salvos com sucesso!');
    });
});

//inicia o servidor 
app.listen(3000, ()=> console.log('Servidor rodando em http://localhost:3000'));