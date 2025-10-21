const express = require('express')
const router = express.Router()
const products = require('./products')
const checkout = require('./checkout')
const upload = require('./upload')
router.use('/products', products)
router.use('/checkout', checkout)
router.use('/upload', upload)
module.exports = router
