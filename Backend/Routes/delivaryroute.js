import express from 'express'
import { createdelivary, delivaryid, viewalldelivary } from '../Controllers/delivarycontroller.js';

const router=express.Router()
router.post('/register',createdelivary)
router.get('/shop/:id',viewalldelivary)
router.get('/delivarygetid/:id',delivaryid)

export default router;