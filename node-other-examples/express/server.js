import express from 'express'

const app  = express()

app.get('/', (req, res, next) => {
    res.send("Welcome to coders bank ddd !!!");
})

app.get('/health', (req, res) => {
    // res.send('Hey! I am healthy')
    res.status(400).json({message : "All good!"})
})

const PORT = process.env.PORT || 4000 

app.listen(PORT, () => {
    console.log(`Server is listening on port ${PORT}`)
})
