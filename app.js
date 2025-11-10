const express = require("express");
const path = require("path");

const app = express();

const PORT = 3000;

const assetsPath = path.join(__dirname, "public/");

app.use(express.static(assetsPath));
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

const links = [
  { href: "/", text: "Home" },
  { href: "about", text: "About" },
  { href: "adjalksdjf", text: "404 Page" },
];

const users = ["Rose", "Cake", "Biff"];

app.get("/", (_, res) => {
  res.render("index", { users: users, links: links });
});

app.get("/about", (_, res) => {
  res.render("about", { links: links });
});

app.use((_, res) => {
  res.status(404).render("404", { links: links });
});

app.listen(PORT, () => {
  console.log("server running on", PORT);
});
