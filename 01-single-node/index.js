const express = require("express");

const app = express();
const PORT = process.env.PORT || 8000;

app.get("/heavy", (req, res) => {
  let count = 0;

  for (let i = 0; i < 200000000; i++) count++;

  res.status(200).send(`Count is ${count}`);
});

app.listen(PORT, () => {
  console.log(`App listening on Port : ${PORT}`);
  console.log(`Worker ID: ${[process.pid]}`);
});
