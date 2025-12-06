const express = require('express');
const client = require('prom-client');

const app = express();
const collectDefaultMetrics = client.collectDefaultMetrics;
collectDefaultMetrics({ timeout: 5000 });

const visitCounter = new client.Counter({
  name: 'homepage_hits_total',
  help: 'Total number of homepage hits'
});

app.get('/', (req, res) => {
  visitCounter.inc();
  res.send('Hello — Prometheus monitoring enabled!');
});

app.get('/metrics', async (req, res) => {
  res.set('Content-Type', client.register.contentType);
  res.end(await client.register.metrics());
});

app.listen(5000, () => console.log('App listening on port 5000'));

