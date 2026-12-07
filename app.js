import express from 'express';

const app = express();
const port = 3000;

import {dbClient} from "./include/db.js";

app.get('/', (req, res) => {
  res.send(dbClient);
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
