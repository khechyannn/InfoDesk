import express from 'express';
import {FactionValidationMiddleware } from '../middlewares/validation';
import {FactionController} from '../controller';
import AuthMiddleware from '../auth/auth.middleware';

const router = express.Router();

router.get('/', FactionController.get);
router.post('/',AuthMiddleware.authenticateFor(["admin","superAdmin"]), FactionValidationMiddleware.validateAddArgs ,FactionController.post);
router.put('/:id', AuthMiddleware.authenticateFor(["admin","superAdmin"]),FactionValidationMiddleware.validateEditArgs, FactionController.put);
router.delete('/:id', AuthMiddleware.authenticateFor(["admin","superAdmin"]),FactionValidationMiddleware.validateDeleteArgs, FactionController.delete);

export default router;