import express from 'express';

import routes from './routes/index.js';

import logger from './middleware/logger.js';
import requestId from './middleware/requestId.js';
import notFound from './middleware/notFound.js';
import errorHandler from './middleware/errorHandler.js';

const app = express();

app.use(express.json());

app.use(logger);
app.use(requestId);

app.use('/api', routes);

app.use(notFound);
app.use(errorHandler);

export default app;