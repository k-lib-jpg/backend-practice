import express from 'express';
import { AppDataSource } from './datasource';

const app = express();
app.use(express.json());
app.use(express.static('public'));
const PORT = 8888;

app.get('/', (req, res) => {
  res.sendFile(__dirname + '/public/index.html');
});

app.get('/users/:id', (req, res) => {
  res.send(`User Id is ${req.params.id}.Name is ${req.query.name}.Age is ${req.query.age}`);
});

app.post('/', (req, res) => {
 res.send(req.body);
});

app.put('/users/:id', (req, res) => {
  res.send(
    req.body
  );
});

app.delete('/users/:id', (req, res) => {
  res.send(req.params.id);
});

app.listen(PORT, () => {
  console.log('サーバーが起動しました')
});

AppDataSource.initialize().then(() => {
  console.log('データベース接続成功');
}).catch((error) => {
  console.error('データベース接続失敗', error);
});

// import * as http from 'http';

// const server = http.createServer((req, res) => {
//  res.writeHead(200, {'Content-Type': 'text/plain; charset=utf-8'});
//  res.end('Hello Node.js');
// });

// const PORT = 8888;
// server.listen(PORT, () => {
//   console.log('サーバーが起動しました')
// });

