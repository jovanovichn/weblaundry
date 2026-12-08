import express from 'express';
import path from 'node:path'; // Import the path module

import { fileURLToPath } from 'node:url';
import { dirname } from 'node:path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

import {Page} from "./include/page.js";
import {Uuid} from "./include/util.js";

const app = express();
const port = 3000;

import {dbClient} from "./include/db.js";

// Middleware to parse incoming JSON and form data
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

let pages = [];
Page.getPages("9b7cee48-6a4e-4027-b11e-95a4d6d6d7e3").then(function(response){
  
  for(key in response.Items){
    let values = response.Items[key];
    let page = new Page(values.id);
    page.populate(values);
    pages.push(page);
  }
  console.log(pages);
}).catch(function(err){
  console.log("Could not load pages");
});

app.get('/getUuid', (req, res) => {
  res.send(Uuid.getUuid());
});

app.use(express.static(path.join(__dirname, 'public')));

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
