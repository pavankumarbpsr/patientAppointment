const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const morgan = require('morgan');
const routes = require('./routes');
const errorHandler = require('./middlewares/error');

const app = express();

app.use(morgan('dev'));
app.use(cors());
app.use(bodyParser.json());

app.use('/api/v1', routes);

app.use(errorHandler);

module.exports = app;
