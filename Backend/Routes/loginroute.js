// import createlogin from "./Controllers/logincontroller.js"
import express from 'express'
import { createlogin } from '../Controllers/logincontroller.js';

const router=express.Router()
router.post('/loginid',createlogin)

export default router;