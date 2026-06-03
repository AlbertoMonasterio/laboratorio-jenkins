const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
  res.send('Hello, World from Docker and Jenkins!');
});

app.listen(port, () => {
  console.log(`App running on http://localhost:${port}`);
});

Editar el archivo package.json

{
  "name": "my-node-app",
  "version": "1.0.0",
  "description": "A simple Node.js app to demonstrate CI/CD with Docker and Jenkins",
  "main": "app.js",
  "scripts": {
    "start": "node app.js"
  },
  "dependencies": {
    "express": "^4.17.1"
  }
}
