import { createUser, deleteuser, edituser, getuserid, mangeuser, updateuser } from '../Controllers/useregcontroller.js'
import express from 'express'

const router=express.Router()
router.post('/register',createUser)
router.get('/getallusers',mangeuser)
router.get('/usergetid/:id',getuserid)
router.get('/getmyusers/:id',edituser)
router.put('/getedituser/:id',updateuser)
router.delete('/myuserdelete/:id',deleteuser)

export default router;