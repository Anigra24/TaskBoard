
require('dotenv').config();

const app = require('./app');
const connectDB = require('./config/db');

const startServer = async () => {
  const port = Number(process.env.PORT);

  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error('A valid PORT must be configured.');
  }

  await connectDB();

  app.listen(port);
};

startServer().catch((error) => {
  process.stderr.write(`${error.message}\n`);
  process.exit(1);
});
