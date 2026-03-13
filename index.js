const express = require("express")
const app = express();
const controller = require("./controller/controller.js")

app.use("/", controller)

const PORT = 3055;

app.listen(PORT, () => {
    console.log(`Servidor funcionando na porta ${PORT}`)
})

