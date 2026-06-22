const { User }    = require('../models/User');
const { Product } = require('../models/Product');
const { Cart }    = require('../models/Cart');

const getCart = async (req, res) => {
    try {
        const user = await User.findOne({ email: req.user.email }).populate(
            { 
            path: 'cart',
            populate: { 
                path: 'products',
                 model: 'Product'
                 }  
        }
    )

        if (!user){

        return res.status(404).json({ 
            message: 'User not found' 
        })
    }

        return res.status(200).json({
             cart: user.cart
            })



    } catch (error) {
        return res.status(500).json({ 
            message: 'Server error', 
            error: error.message });
    }
}

//add cart
const addToCart = async(req,res)=>{
    try{
        const {products:productIds} = req.body;
        const user = await User.findOne({ email: req.user.email });
        if(!user){
            return res.status(404).json({message:"user not found"})
        }


let cart;
if(user.cart){
    cart=await cart.findById(user.cart).populate('products');
    const existingIds= cart.products.map((p)=>p._id.toString());
for(const productId of productsIds){
    if(!existingIds.includes(productId)){
        cart.products.push(productId)
    }

    }
}else{
    cart = new cart({products:productIds, total:0});
    await cart.save();
    user.cart =cart._id;
    await user.save();

}

await cart.populate('products');
cart.total =cart.products.reduce((sum,p)=>sum +p.price, 0);
await cart.save();
return res.status(200).json({
    message:"Cart updated", 
    cart 
})

        
    } catch (error) {
        return res.status(500).json({ 
            message: 'Server error', 
            error: error.message 
        })
    }
}
    

//remove cart
const removeFromCart = async (req, res) => {
    try {
        const { productID } = req.body;
        const user = await User.findOne({ email: req.user.email });
        if (!user) return res.status(404).json({
             message: "User not found" })

        const cart = await Cart.findById(user.cart).populate('products');
        if (!cart){
        return res.status(404).json({ message: 'product not  in cart' })
        }


        // Find the index of the product to remove
        const index = cart.products.findIndex(p => p._id.toString() === productID);
        if (index === -1) return res.status(404).json({ message: 'Product not in cart' });

        cart.products.splice(index, 1);  // remove 1 item at that index
        cart.total = cart.products.reduce((sum, p) => sum + p.price, 0);
        await cart.save();

        return res.status(200).json({ 
            message: 'Product removed from cart', 
            cart
         })



    } catch (error) {
        return res.status(500).json({
             message: 'Server error',
              error: error.message });
    }
}


module.exports = { getCart, addToCart, removeFromCart };

