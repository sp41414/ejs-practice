const express = require("express");
const path = require("path");

const app = express();

const PORT = 3000;

const assetsPath = path.join(__dirname, "public/");

app.use(express.static(assetsPath))
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

const links = [
	{ href: "/", text: "Home" },
	{ href: "about", text: "About" }
]

const users = [
	"Rose", "Cake", "Biff"
]

app.get("/", (req, res) => {
	res.render("index", { users: users, links: links });
});

app.listen(PORT, () => {
	console.log("server running on", PORT);
});
