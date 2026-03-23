import express, { Request, Response } from 'express'
import { router }  from './src/routes';
import DB from './src/config/db.config';

const app = express()
const PORT = 8012

// Database 
DB();

app.use('/api/users', router);
app.get('/', (req:Request, res:Response) => {
    res.json({data : "Ok!"});
});

app.listen(PORT, ():void => {
    console.log(`Server is running on port ${PORT}`)
})