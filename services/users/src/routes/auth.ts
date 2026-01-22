import { Router, type Router as RouterType } from 'express';

const router: RouterType = Router();

router.post('/login', (req, res) => {
  // Login logic here
  res.send('Login endpoint');
});

router.post('/register', (req, res) => {
  // Register logic here
  res.send('Register endpoint');
});

export const authRouter = router;
