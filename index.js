import express from "express"
import cors from "cors"
import mysql2 from "mysql2"
import "dotenv/config"

const app = express()

app.use(express.json())
app.use(cors())

const sql = mysql2.createPool({
    host: process.env.HOST_BANCO,
    user: process.env.USUARIO_BANCO,
    password: process.env.SENHA_BANCO,
    database: process.env.NOME_BANCO
})

// ROTA PARA LISTAR AS MÚSICAS
app.get("/", (request, response) => {

    const comandoSelect = "SELECT * FROM musicas_pedro_kayke"

    sql.query(comandoSelect, (error, data) => {

        if (error) {
            console.log(error)
            response.status(500).json({ mensagem: "Erro ao buscar músicas" })
            return
        }

        response.json(data)

    })
})

// ROTA PARA CADASTRAR MÚSICAS
app.post("/cadastrar", (request, response) => {

    const { titulo, artista, genero, ano, duracao } = request.body

    const comandoInsert = "INSERT INTO musicas_pedro_kayke (titulo, artista, genero, ano, duracao) VALUES (?, ?, ?, ?, ?)"

    sql.query(comandoInsert, [titulo, artista, genero, ano, duracao], (error) => {

        if (error) {
            console.log(error)
            response.status(500).json({ mensagem: "Erro ao cadastrar música" })
            return
        }

        response.status(201).json({ mensagem: "Música cadastrada com sucesso!" })

    })
})

// ROTA PARA APAGAR MÚSICAS
app.delete("/apagar/:id", (request, response) => {

    const { id } = request.params

    const comandoDelete = "DELETE FROM musicas_pedro_kayke WHERE id = ?"

    sql.query(comandoDelete, [id], (error) => {

        if (error) {
            console.log(error)
            response.status(500).json({ mensagem: "Erro ao apagar música" })
            return
        }

        response.json({ mensagem: "Música apagada com sucesso!" })

    })
})

// ROTA PARA BUSCAR UMA MÚSICA PELO ID
app.get("/musica/:id", (request, response) => {

    const { id } = request.params

    const comandoSelect = "SELECT * FROM musicas_pedro_kayke WHERE id = ?"

    sql.query(comandoSelect, [id], (error, data) => {

        if (error) {
            console.log(error)
            response.status(500).json({ mensagem: "Erro ao buscar música" })
            return
        }

        response.json(data[0])

    })
})

// ROTA PARA EDITAR MÚSICA
app.put("/editar/:id", (request, response) => {

    const { id } = request.params
    const { titulo, artista, genero, ano, duracao } = request.body

    const comandoUpdate = "UPDATE musicas_pedro_kayke SET titulo = ?, artista = ?, genero = ?, ano = ?, duracao = ? WHERE id = ?"

    sql.query(comandoUpdate, [titulo, artista, genero, ano, duracao, id], (error) => {

        if (error) {
            console.log(error)
            return
        }

        response.json({ mensagem: "Música alterada com sucesso!" })

    })
})

// INICIAR SERVIDOR
app.listen(3000, () => {
    console.log("Servidor Online")
})

export default app