const express= require('express');
const app=express();
const EjsMateEngine = require('ejs-mate');
const mongoose=require('mongoose');
const seed=require('./seed');
const ProductRoutes=require('./routes/productRoutes')
const ReviewRoutes=require('./routes/reviewRoutes')
const path=require('path')
const methodOverride = require('method-override')
const session = require('express-session')
const flash = require('connect-flash')


mongoose.connect('mongodb://localhost/ShoppingCart')
.then(()=>{
    console.log('db connected');
})

// seed()
app.engine('ejs', EjsMateEngine);

app.set('view engine','ejs')
app.set('views', path.join(__dirname, 'views'));

app.use(express.static(path.join(__dirname,'public')))
app.use(express.urlencoded({extended:true}))
app.use(methodOverride('_method'))

app.use(session({
    secret: 'shoppingadda-secret-key',
    resave: false,
    saveUninitialized: true
}))
app.use(flash())

app.use((req, res, next) => {
    res.locals.success = req.flash('success')
    res.locals.error = req.flash('error')
    next()
})

app.use(ProductRoutes)
app.use(ReviewRoutes)



app.get('/',(req,res)=>{
    res.redirect('/products')
})






app.listen(3000,()=>{
    console.log('ho gaya connect')
})
