import express from 'express'
import { addReview, createproduct,  deleteproduct,  getsingleproduct,  productedit,  productview, updateproduct, viewall } from "../Controllers/productcontroller.js"
import upload from '../Upload/upload.js';

const router=express.Router()
router.post('/addproduct',upload.single('productimg'),createproduct)
router.get('/getproduct/:id',productview)
// router.get('/getviewedit/:id',productedit)
// router.put('/updateproduct/:id',updateproduct)
router.get(
  "/getviewedit/:id",
  productedit
);


router.put(

  "/updateproduct/:id",

  upload.single(
    "productimg"
  ),

  updateproduct

);

router.delete(
  "/deleteproduct/:id",
  deleteproduct
);

router.get('/allproducts/:id',viewall)
router.get('/singleorder/:id',getsingleproduct)
router.put(
   "/review/:id",
   addReview
);


export default router;