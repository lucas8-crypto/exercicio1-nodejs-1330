const express = require("express");
const app = express.Router();

const lista = require("../repository/bd.json")

app.get("/", (req, res) => {
    res.send("Olá, mundo!")
})

app.get("/usuario", (req, res) => {
    res.json(lista)
})

app.get("/site", (req, res) => {
    res.send(`Bem-vindo ao servidor Node.js Este é exemplo de rotas simples`)
})

app.get("/calculo/:valor", (req, res) => {
    res.send(`O valor de ${req.params.valor} elevado ao quadrado é ${Math.pow(req.params.valor, 2)}`)
})

module.exports = app