import express from 'express'
import mongoose from 'mongoose';
import dotenv from 'dotenv'
import router from './Router/index.js'

const app = express();
app.use(express.json());

dotenv.config();

mongoose.connect(process.env.URL);

mongoose.connection.on('open', () => {
    console.log('db connected');
})

mongoose.connection.on('error', (err) => {
    console.log('err', err);
})

app.listen(3000, () => {
    console.log('server is running on port 3000');
})

app.use('/api', router)

app.get('/', (req, res) => {
    res.send(Date.now().toString())
})