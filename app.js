import express from "express";
import bodyParser from "body-parser";
import path from "path";
import { fileURLToPath } from "url";

const app = express();
const port = 3000;

// Setup for EJS and static files
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));
app.use(bodyParser.urlencoded({ extended: true }));

// Store posts in memory
let posts = [];

// Home route
app.get("/", (req, res) => {
  res.render("home", { posts });
});

// Compose (GET)
app.get("/compose", (req, res) => {
  res.render("compose");
});

// Compose (POST)
app.post("/compose", (req, res) => {
  const post = {
    title: req.body.postTitle,
    content: req.body.postContent,
  };
  posts.push(post);
  res.redirect("/");
});

// Edit (GET)
app.get("/edit/:id", (req, res) => {
  const id = req.params.id;
  const post = posts[id];
  if (!post) return res.status(404).send("Post not found");
  res.render("edit", { id, post });
});

// Edit (POST)
app.post("/edit/:id", (req, res) => {
  const id = req.params.id;
  posts[id] = {
    title: req.body.postTitle,
    content: req.body.postContent,
  };
  res.redirect("/");
});

// Delete
app.get("/delete/:id", (req, res) => {
  const id = req.params.id;
  posts.splice(id, 1);
  res.redirect("/");
});

// Start server
app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
