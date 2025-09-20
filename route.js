import express from "express";
import { usersignup ,userLogin} from './controller.js'

const router = express.Router()

router.get('/Login',userLogin)
router.get('/signup',usersignup)

export default router