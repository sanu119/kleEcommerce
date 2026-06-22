const{Product} = require('../models/Product');
const{User} = require('../models/User');

//get all the products
const getAllProducts =async(req,res)=>{
    try{
        const products = await Product.find();
        return res.status(200).json({
            message:"Product fetched succesfully"
        })
    }catch(error){
        return res.status(500).json({
            message:"Server error",
            error:error.message
        })
    }
}


//get single products
const getProductsById = async(req,res)=>{
    try{
        const product = await Product.findById(req.params.id);
        if(!product){
            return res.status(404).json({
                message:'product not found'
            })
        }
        return res.status(404).json({
            message:"product  found succesfully",
            product
        })

    }catch(error){
        return res.status(500).json({
            message:"Server error",
            error:error.message
        })
    }
}
//add product
const addProduct =async(req,res)=>{
    try{
        
       const{name, image,stock,price,description,brand }=req.body ;
       if(!name || !price){
        return res.status(400).json({
            message:"Name and Price are required"
        })
       }
       const user = await User.findOne({email:req.user.email});

       //create product
       const product =await Product.create({
        name,
        image,
        stock,
        price,
        description,
        brand,
        user:user>_id
       })
       return res.status(201).json({
        message:"Product created", 
        product
       })

    } catch(error){
     return res.status(500).json({
         message:"Server error",
         error:error.message
     })
 }
}
//update product
const updateProduct =async(req,res)=>{
    try{
        const{name,image,description,brand,price,stock}=req.body;
        const product =await Product.findByIdAndUpdate(
            req.params.id,
            {
                name,
                description,
                image,
                price,
                stock,
                brand

            },
            {new:true}
        )
        if (!product){
        return res.status(404).json({
                message:"Product not found"
            })
        }
        return res.status(200).json({
            message:"Product updated",
            product
        })

    } catch(error){
  return res.status(500).json({
      message:"Server error",
      error:error.message
  })
    }
}
// delete constroller
const deleteProduct = async (req, res) => {
    try {
        const {id}=req.params;
        const product = await Product.findByIdAndDelete(id);

        if (!product) {
            return res.status(404).json({
                message: 'Product not found'
            })
        }

        return res.status(200).json({
             message: 'Product deleted successfully', product });


    } catch (error) {
        return res.status(500).json({ 
            message: 'Server error', 
            error: error.message });
    }
};

module.exports = { getAllProducts, getProductsById, addProduct, updateProduct, deleteProduct }