const http = require("http");

const users = [
  { id: 1, name: "Forsyth", role: "Developer" },
  { id: 2, name: "Ada", role: "Designer" },
  { id: 3, name: "John", role: "Manager" },
];

const products = [
  { id: 1, name: "Laptop", price: 500 },
  { id: 2, name: "Phone", price: 200 },
  { id: 3, name: "Headphones", price: 80 },
];

const server = http.createServer((req, res) => {
  res.setHeader("Content-Type", "application/json");

  if (req.url === "/") {
    res.writeHead(200);
    res.end(JSON.stringify({ message: "Welcome to the Node.js API Server!" }));
  } 
  else if (req.url === "/users") {
    res.writeHead(200);
    res.end(JSON.stringify(users));
  } 
  else if (req.url === "/products") {
    res.writeHead(200);
    res.end(JSON.stringify(products));
  } 
  else {
    res.writeHead(404);
    res.end(JSON.stringify({ error: "Route Not Found" }));
  }
});

server.listen(4000, () => {
  console.log("🚀 API Server running at http://localhost:4000");
});
