import express from 'express';
import { googleLogin, login, register } from '../controller/userController';
const userRouter = express.Router();

userRouter.post('/login',login)
userRouter.post('/register',register)
userRouter.post('/google',googleLogin)

export default userRouter;