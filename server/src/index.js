const express = require('express')
const cors = require('cors')
const helmet = require('helmet')
const bodyParser = require('body-parser')
const api = require('./routes/api')

const app = express()
app.use(helmet())
app.use(cors({ origin: true }))
app.use(bodyParser.json({ limit: '10mb' }))

app.use('/api', api)

const PORT = process.env.PORT || 4000
app.listen(PORT, ()=> console.log('Server running on', PORT))
