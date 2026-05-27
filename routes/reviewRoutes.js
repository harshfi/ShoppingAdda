const express=require('express')
const router=express.Router();
const Product=require('../models/product')
const Review=require('../models/reviews')
const { asyncHandler } = require('../middleware/errorHandler')

router.post('/products/:id/reviews', asyncHandler(async (req,res)=>{
    const {id}= req.params;
    const {rating,comment}=req.body;
    const product=await Product.findById(id);
    if (!product) {
        return res.status(404).render('partials/error.ejs',{error:'Product not found'})
    }
    const review= await Review.insertOne({rating,comment})
    product.reviews.push(review);
    await product.save();
    res.redirect(`/products/show/${id}`);
}))

router.delete('/products/:pid/reviews/delete/:rid', asyncHandler(async(req,res)=>{
    const {pid,rid} =  req.params;
    const review = await Review.findByIdAndDelete(rid)
    if (!review) {
        return res.status(404).render('partials/error.ejs',{error:'Review not found'})
    }
    res.redirect(`/products/show/${pid}`)
}))

module.exports=router;
