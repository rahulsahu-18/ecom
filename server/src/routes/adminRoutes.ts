import express from 'express';
import { adminInfo, adminLogin } from '../controller/adminController';
import { isAdminAuth } from '../middleware/authAdminMiddleware';

const adminRoutes = express.Router();

adminRoutes.post('/login',adminLogin);
adminRoutes.get('/admin-info',isAdminAuth,adminInfo);

export default adminRoutes;