const express = require('express')
const router = express.Router()
router.post('/sign', (req,res)=>{
  // In production implement Cloudinary signed upload params here.
  res.json({signed:false, message:'Implement Cloudinary signed upload on server.'})
})
module.exports = router
