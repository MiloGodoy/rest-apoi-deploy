import express, { json } from 'express'
import { moviesRouter } from './routes/movies'
import { corsMiddleware } from './middlewares/cors'

// import fs from 'node:fs'

// const movies = JSON.parse(fs.readFileSync('./movies.json', 'utf-8'))

// import { createRequire } from 'node:module'
// const require = createRequire(import.meta.url)
// const movies = require('./movies.json')

const app = express()
app.use(json())
app.use(corsMiddleware())

app.disable('x-powered-by')


app.use('/movies', moviesRouter)

const PORT = process.env.PORT ?? 3000

app.listen(PORT, () => {
    console.log(`server listening on port ${PORT}`)
})