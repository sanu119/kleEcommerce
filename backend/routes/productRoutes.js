const express =require('express');
const router = express.Router();
const {protect}=require('../middlewares/auth');
const {
   
    getAllProducts,
    getProductsById,
    addProduct,
    updateProduct,
    deleteProduct} =require('../controllers/productController');

//routes

router.get('/', getAllProducts);
router.get('/:id', protect,getProductsById);
router.post('/', protect,addProduct);
router.patch('/:id', protect,updateProduct);
router.delete('/:id', protect,deleteProduct); 


module.exports=router;