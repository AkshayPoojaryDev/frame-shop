const express = require('express')
const cors = require('cors')
const helmet = require('helmet')

const api = require('./routes/api')

const rateLimit = require('express-rate-limit')
const { z } = require('zod')

const app = express()
app.use(helmet())
app.use(cors({ origin: true }))
app.use(express.json({ limit: '10mb' }))
app.use(express.urlencoded({ extended: true, limit: '10mb' }))

// Rate Limiter
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // Limit each IP to 100 requests per windowMs
    message: 'Too many requests from this IP, please try again later.'
})
app.use(limiter)

// Validation Schema Example
const checkoutSchema = z.object({
    email: z.string().email(),
    items: z.array(z.object({
        id: z.string().or(z.number()),
        quantity: z.number().min(1)
    }))
})

app.post('/api/checkout/validate', (req, res) => {
    try {
        const data = checkoutSchema.parse(req.body)
        res.json({ success: true, data })
    } catch (e) {
        res.status(400).json({ error: e.errors })
    }
})

app.use('/api', api)

const PORT = process.env.PORT || 4000
app.listen(PORT, () => console.log('Server running on', PORT))
