// npm init
// npm i express
// instalar extensão RapidAPI Client
// node index.js
// testar delete: http://localhost:3000/clientes/12345678901 Substitua 12345678901 por um CPF
// {"resposta": "Cliente deletado do banco de dados"}
// 2 get 1 input
// crtl + c, seta para cima para atualizara API

// GET /clientes (Listar todos) Método: Mude o botãozinho para GET.URL: http://localhost:3000/clientes OK

// GET /clientes/:cpf (Buscar um específico) Método: Deixe em GET.URL: http://localhost:3000/clientes/16212007925 (CPF da Iza, por exemplo). OK

// POST /clientes (Cadastrar novo) Método: Mude o botãozinho para POST.URL: http://localhost:3000/clientes ok
//*** POST - Configurando o Body: 1. Logo abaixo da URL, clique na aba Body.
//2. Selecione a opção JSON (logo abaixo das abas).
//3. Na caixa de texto preta que aparecer, cole os dados do novo cliente que quer cadastrar, por exemplo:
//JSON - {"nome": "Pedro","email": "pedro@gmail.com","telefone": "99 98888-8888","cpf": "123.456.789-10","rua": "Rua Central","cidade": "Curitiba","UF": "PR","senha": "pedro123"}
 
// DELETE /clientes/:cpf (Deletar) Método: Mude o botãozinho para DELETE.URL: http://localhost:3000/clientes/16212007925

// PUT /clientes/:cpf (Atualizar dados) Método: Mude o botãozinho para PUT.URL: http://localhost:3000/clientes/14212407926 (CPF do Jão, por exemplo).

const express = require('express')
const app = express()
const port = 3000
app.use(express.json())
const fs = require('fs')

// POST 
app.post("/clientes", (req,res) => {
    const cliente = req.body
    if (!cliente || Object.keys(cliente).length === 0) {
        res.status(400).json({resposta: "Body não preenchido"})
    } else {
        try {
            const bd = JSON.parse(fs.readFileSync('bd.json', 'utf8'))
            bd.push(cliente)
            fs.writeFileSync('bd.json', JSON.stringify(bd), 'utf8')
            res.status(200).json({resposta: "Cliente cadastrado com sucesso!"})
        } catch(error) {
            res.status(500).json({resposta: error.message})
        }
    }    
})

//NOVA: GET /clientes (Listar todos)
app.get("/clientes", (req, res) => {
    try {
        const clientes = JSON.parse(fs.readFileSync("bd.json", "utf8"))
        res.status(200).json(clientes)
    } catch (error) {
        res.status(500).json({ resposta: error.message })
    }
})

//GET /clientes/:cpf (Buscar um por CPF)
app.get("/clientes/:cpf", (req, res) => {
    const cpf = req.params.cpf
    try {
        const clientes = JSON.parse(fs.readFileSync("bd.json", "utf8"))
        const clienteEncontrado = clientes.find(
            (c) => c.cpf.replace(/[^\d]/g, '') == cpf
        )
        if (!clienteEncontrado) {
            return res.status(404).json({ resposta: "cliente não existe no banco de dados" })
        }
        res.status(200).json(clienteEncontrado)
    } catch (error) {
        res.status(500).json({ resposta: error.message })
    }
})

//DELETE
app.delete("/clientes/:cpf", (req, res) => {
    const cpf = req.params.cpf

    try{
        const clientes = JSON.parse(fs.readFileSync("bd.json", "utf8")) // Corrigido readFileSync
        const indice_cliente = clientes.findIndex(
            (cliente) => cliente.cpf.replace(/[^\d]/g, '') == cpf
        )
    if (indice_cliente == -1){
        return res.status(404).json ( // Corrigido res.status(404)
            {resposta: "cliente não existe no banco de dados"}
        )
    }
    clientes.splice(indice_cliente, 1) // Corrigido ortografia da variável
    fs.writeFileSync("bd.json", JSON.stringify (clientes), "utf8")
    res.status (200).json ({resposta: "Cliente deletado do banco de dados"})
} catch(error){
    res.status(500).json ({resposta: error.message})
}
})

// PUT /clientes/:cpf (Atualizar)
app.put("/clientes/:cpf", (req, res) => {
    const cpf = req.params.cpf
    const dadosNovos = req.body
    try {
        const clientes = JSON.parse(fs.readFileSync("bd.json", "utf8"))
        const indice_cliente = clientes.findIndex(
            (cliente) => cliente.cpf.replace(/[^\d]/g, '') == cpf
        )
        if (indice_cliente == -1) {
            return res.status(404).json({ resposta: "cliente não existe no banco de dados" })
        }
        
        // Atualiza os dados mantendo o que não foi enviado
        clientes[indice_cliente] = { ...clientes[indice_cliente], ...dadosNovos }
        fs.writeFileSync("bd.json", JSON.stringify(clientes), "utf8")
        res.status(200).json({ resposta: "Cliente atualizado com sucesso!" })
    } catch (error) {
        res.status(500).json({ resposta: error.message })
    }
})

// GET OLA ---
app.get("/ola", (req, res)=>{
    res.json({resposta: "Olá Mundo!"})
})

app.listen(port, ()=>{
    console.log("API rodando na porta " + port)
})