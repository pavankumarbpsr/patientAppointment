const mongoose = require('mongoose');
const app = require('./app');
require('dotenv').config();

mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => {
  console.log('Database connected');
  app.listen(process.env.port, () => console.log(`Server running on port ${process.env.port}`));
})
.catch(err => {
  console.error('Database connection error:', err);
  process.exit(1);
});
