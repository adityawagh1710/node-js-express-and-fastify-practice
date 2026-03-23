// NPM module 

// const color = require('cli-color')
// console.log(color.red("Hello Node JS"))



// Local module 
// const auth  = require('./auth')
// auth.register('CodersGyan')
// auth.login('CodersGyan', 'secret')

// Core modules

const path = require('path')

// dirname 
// console.log('Folder name:', path.dirname(__filename))

// filename 
// console.log('File name:', path.basename(__filename))

// Extension
// console.log('Ext name :', path.extname(__filename))


// parse
// console.log('Parse : ', path.parse(__filename))

// Join
// console.log('Join : ', path.join(__dirname, 'order', 'app.js'))



// File system 
const fs = require('fs')
// Make a directory
// fs.mkdir(path.join(__dirname, '/test'), (err) => {
//     if(err) {
//         return console.log(err)
//     }

//     console.log('Folder created')
// })


// Create file 
// fs.writeFile(path.join(__dirname, 'test', 'test.txt'), 'Hello Node\n', (err) => {
//     if(err) {
//         console.log(err)
//     }

//     fs.appendFile(path.join(__dirname, 'test', 'test.txt'), 'More data', (err) => {
//         if (err) {
//             console.log(err)
//         }

//     })

//     console.log('File created ...')
// })


// Read file 
// fs.readFile(path.join(__dirname, 'test', 'test.txt'), (err, data) => {
//     if(err) {
//         throw err
//     }

//     const content = Buffer.from(data)
//     console.log(content.toString())
// })


// fs.readFile(path.join(__dirname, 'test', 'test.txt'), 'utf-8', (err, data) => {
//     if(err) {
//         throw err
//     }    
//     console.log(data)
// })


// OS Module 

const os = require('os')
// console.log('OS Type:',os.type())
// console.log('OS platform:',os.platform())

// console.log('CPU architecture:', os.arch())
// console.log('CPU details:', os.cpus())

// console.log('Free memory:', os.freemem())
// console.log('Total memory:', os.totalmem())
// console.log('UP Time:', os.uptime())


// Events Module 
 const Emitter = require('events')
// const myEmitter = new Emitter()

// myEmitter.on('somename', (data) => {
//     console.log(data)
// })

// myEmitter.emit('somename', {
//     name: 'Santosh'
// })

class Auth extends Emitter {
    register (username) {
        console.log('Registered successfully...')
        this.emit('registered', username)
    }
}

const auth = new Auth()
// Listen
// verify email 
auth.on('registered', (username) => {
    console.log(`Sending email to ${username}`)
})

// welcome email
auth.on('registered', (username) => {
    console.log(`Sending welcome email to ${username}`)
})

auth.register('codeGyan')
