import { Router } from 'express';
import {
  register,
  login,
  refreshHandler,
  verifyEmailHandler,
  logout,
  sendPasswordResetHandler,
  resetPasswordHandler,
} from '../controllers/auth.controller';

const router = Router();

router.post('/register', register);
router.post('/login', login);
router.get('/refresh', refreshHandler);
router.get('/logout', logout);
router.get('/email/verify/:code', verifyEmailHandler);
router.post('/password/forgot', sendPasswordResetHandler);
router.post('/password/reset', resetPasswordHandler);

export default router;
