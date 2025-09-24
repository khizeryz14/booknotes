import express from "express";
import pg from "pg"
import bodyParser from "body-parser";

const app = express()
const PORT = 3000

app.use(bodyParser.urlencoded({extended: true}))
app.use(express.static("public"));

const db = new pg.Client({
    user: "postgres",
    host: "localhost",
    database: "booknotes",
    password: "admin",
    port: 5432
});

db.connect();

let books =[
    {id: 1, title: "1984", author: "George Orwell", notes:"A shitty book", coverId: "9780451524935"},
    {id: 2, title: "The Long Halloween", author: "Loeb", notes:"A gritty book", coverId: "9781401291822"}
]

app.listen(PORT, () => {
    console.log("Server started on PORT", PORT);
})

app.get("/", async (req, res) => {
    const response = await db.query("SELECT * FROM book ORDER BY id")
    const books = response.rows;
    res.render("index.ejs", {
        books: books
    })
})

app.post("/add", async (req, res) => {
    await db.query("INSERT INTO book(title, author, notes, isbn) VALUES ($1, $2, $3, $4)", [req.body.title, req.body.author, req.body.notes, req.body.coverId])
    res.redirect("/")
})

app.post("/delete/:id", async (req, res) => {
    await db.query("DELETE FROM book WHERE id = $1", [req.params.id])
    res.redirect("/")
})