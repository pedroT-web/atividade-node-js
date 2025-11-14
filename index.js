const express = require('express')
const app = express()

app.use(express.json());

// app.get('/teste', (req, res)=>{
//     res.send("Teste")
// })

app.get('/cardapio', (req, res)=>{
    
})

app.get('/cardapio/:id', (req, res)=>{
    
})

app.post('/cardapio', (req, res) => {
    
})

app.delete('/cardapio/:tipo/:id', (req, res) => {

})

app.listen(3000, ()=>{
    console.log("Porta Rodando")
})