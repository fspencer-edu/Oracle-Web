// Index
// Express api router

import express from 'express';
import apiRouter from './OracleRouter.js';

const app = express();

app.use(express.json());
app.use('/api', apiRouter);

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
