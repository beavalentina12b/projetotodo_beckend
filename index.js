import express from "express";
import mysql2 from "mysql2"

const app = express()

app.use(express.json ())

app.get("/", (request, response) => {
    response.json({
        message : "𝓑🐆"
    })
})
app.post("/create-task", (request, response) => {
    const { description, status } = request.body

    const insertCommand = "INSERT INTO ToDo_Beatriz(description, status) VALUES (?, ?)"

    sql.query(insertCommand, [description, status], (error) => {
        if (error) {
            console.log(error)
            return
        }
        response.status(201).json({
            message: "Tarefa criada com sucesso!"
        })
    })
})

app.listen(3069, () =>{
    console.log("Servidor rodando na porta 69")
})

const sql = mysql2.createPool({
    host: "benserverplex.ddns.net",
    user: "aluno_projetos",
    password: "aluno@projeto",
    database: "todo_03tbest"
})