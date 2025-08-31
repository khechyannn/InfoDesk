import express from 'express';
import { AuthValidationMiddleware } from '../middlewares/validation';
import AuthController from '../auth/auth.controller';
const router = express.Router();

router.post('/login', AuthValidationMiddleware.validateLoginArgs ,AuthController.login);
// router.post('/refresh', AuthController.refresh);

export default router;