const express=require('express');
const router=express.Router();
const Product=require('../models/product');
const { asyncHandler } = require('../middleware/errorHandler');

router.get('/products', asyncHandler(async (req,res)=>{
    const products=await Product.find({});
    res.render('products/product.ejs',{products});
}))

router.get('/products/show/:id' , asyncHandler(async(req,res)=>{
    const {id}=req.params;
    const product=await Product.findById(id).populate('reviews');
    if (!product) {
        return res.status(404).render('partials/error.ejs',{error:'Product not found'})
    }
    res.render('products/show.ejs', {product});
}))

router.get('/products/new', (req,res)=>{
    res.render('products/new.ejs')
})

router.post('/products/create', asyncHandler(async (req,res)=>{
    const {name,price,img,desc}=req.body;
    const p= await Product.insertOne({name,price,img,desc});
    res.redirect('/products');
}))

router.get('/products/:id/edit', asyncHandler(async(req,res)=>{
    const {id}= req.params;
    const product= await Product.findById(id);
    if (!product) {
        return res.status(404).render('partials/error.ejs',{error:'Product not found'})
    }
    res.render('products/edit.ejs',{product})
}))

router.post('/products/:id/edit', asyncHandler(async(req,res)=>{
    const {id}= req.params;
    const {name,price,img,desc}=req.body;
    const product= await Product.findOneAndUpdate({_id:id},{name,price,img,desc},{new:true});
    if (!product) {
        return res.status(404).render('partials/error.ejs',{error:'Product not found'})
    }
    res.redirect(`/products/show/${id}`)
}))

router.delete('/products/:id/delete', asyncHandler(async(req,res)=>{
    const {id}=req.params;
    const product = await Product.findByIdAndDelete(id);
    if (!product) {
        return res.status(404).render('partials/error.ejs',{error:'Product not found'})
    }
    res.redirect('/products')
}))

module.exports=router;
