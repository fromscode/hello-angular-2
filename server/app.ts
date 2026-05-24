import express, { Request, Response } from 'express'
import menuItems from './menuItems';

const app = express();

app.get('/', (req: Request, res: Response) => {
    res.send("Server is running");
})


app.get('/menu', (req: Request, res: Response) => {
    res.json(menuItems)
})

app.listen(3000, (err) => {
    if (err) console.error(err.message);
    else console.log('Server up and runnning at port 3000')
})