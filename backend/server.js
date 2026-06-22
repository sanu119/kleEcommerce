require('dotenv').config();


const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const connectDB = require('./config/db');

//routes
const authRoutes = require('./routes/authRoutes');
const productRoutes = require('./routes/productRoutes');
const carttRoutes = require('./routes/cartRoutes');
const orderRoutes =require('./routes/orderRoutes');
const app =express();

//middleware
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());

//db connection
connectDB();


//run my routes
app.use('/', authRoutes);
app.use('/products', productRoutes);
app.use('/cart', carttRoutes); 
app.use('/orders', orderRoutes); 

// start server
const PORT= process.env.PORT || 8000;
app.listen(PORT, ()=>{
    console.log(`sever running on http://localhost:${PORT}`);
}
)
