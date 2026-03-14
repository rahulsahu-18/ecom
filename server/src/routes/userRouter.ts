import express from 'express';
import { googleLogin, login, register, userInfo } from '../controller/userController';
import { isAuth } from '../middleware/authMiddleWare';
const userRouter = express.Router();

userRouter.post('/login',login);
userRouter.post('/register',register);
userRouter.post('/google',googleLogin);
userRouter.get('/user-info',isAuth,userInfo)

export default userRouter;