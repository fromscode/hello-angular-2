import express, { Request, Response } from 'express'
import menuItems from './menuItems';
import cors from 'cors'

const app = express();

app.use(cors())

app.get('/', (req: Request, res: Response) => {
    res.send("Server is running");
})


app.get('/menu', (req: Request, res: Response) => {
    res.json(menuItems)
})

app.post('/post', (req: Request, res: Response) => {
    res.send(`Received data: ${JSON.stringify(req.body)}`)
})

app.listen(3000, (err) => {
    if (err) console.error(err.message);
    else console.log('Server up and runnning at port 3000')
})