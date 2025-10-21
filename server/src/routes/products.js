const express = require('express')
const router = express.Router()
router.get('/', (req,res)=>{
  // demo product list
  res.json([
    {id:'f1', title:'Classic Wood', basePrice:20, frames:[{id:'wood',material:'Wood',priceModifier:0}], sizes:[{id:'A4',w:210,h:297,priceModifier:0}]}
  ])
})
module.exports = router
