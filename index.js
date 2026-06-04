const app = require("express")();

const port = 8080;

app.get ('/', (req,res) => {
    res.send("Hola soy Caro");

});

app.listen(port, () => {
    console.log("mensaje en http://localhost:8080")
});
