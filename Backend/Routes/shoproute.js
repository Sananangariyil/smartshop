import express from 'express'
import { createshop, deleteshop,  mangeshop, shopedit, shopid, updateshop } from '../Controllers/shopcontroller.js'

const router=express.Router()
router.post('/register',createshop)
router.get('/getallshop',mangeshop)
router.get('/getmyshop/:id',shopedit)
router.put('/geteditshop/:id',updateshop)
router.delete('/myshopdelete/:id',deleteshop)
router.get('/shopgetid/:id',shopid)

export default router;