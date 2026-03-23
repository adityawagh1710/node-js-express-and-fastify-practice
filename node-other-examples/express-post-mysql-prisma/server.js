import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { requestLogger } from './src/middleware/requestLogger.js';
import { errorLogger } from './src/middleware/errorLogger.js';
import postRouter from './src/post/post.route.js';

const app = express();

// Global middleware 
app.use(cors());
app.use(helmet());
app.use(express.json());
app.use(requestLogger);
app.use(errorLogger);

// Register routes
app.use('/api/posts', postRouter);

app.get('/', (req, res) => {
   res.json({ message: "ok" });
});

app.get('/health', (req, res, next) => {
    res.status(200).json({message:"Hey! I am healthy"});
});

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
    console.log(`Server is listening on port ${PORT}`);
})
app.use(errorLogger);