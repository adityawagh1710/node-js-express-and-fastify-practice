import express from 'express';
import cors from 'cors';
import { connectDB } from './src/config/db.js';
import userRouter from './src/user/user.route.js';
import helmet from 'helmet';

const app = express();

// databae 
try {
    connectDB();
    console.log('Connected to DB');
} catch(err) {
    console.error(err);
    process.exit(1);
}

const reqLogger = (req, res, next) => {
    console.log(`${new Date().toISOString()} ${req.method} ${req.url}`);

    next();
}

// Global middleware
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(reqLogger)

// Register routes 
app.use('/api/users', userRouter);

app.get('/health', (req, res, next) => {
    res.status(200).json({ message:"All Good!" });
});


app.use((err, req, res, next) => {
    console.error(err.stack);
    const statusCode = err.statusCode || 500;

    res.status(statusCode).json({ message: err.message});
})

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
    console.log(`Server is listening on port ${PORT}`)
})
