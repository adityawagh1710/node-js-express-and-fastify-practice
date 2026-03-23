// HTTP Module 

const http = require('http')
const fs = require('fs')
const path = require('path')

const app = http.createServer((req, res) => {
    let page = 'index.html'

    if (req.url === '/about') {
        page = 'about.html'
    }

    fs.readFile(path.join(__dirname, 'public', page), (err, content) => {
        if(err) {
            throw err
        }

        res.end(content)
    })
})

const PORT = process.env.PORT || 3000

app.listen(PORT, () => {
    console.log(`Listening on port ${PORT}`)
})