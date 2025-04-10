import express, { Request, Response } from 'express';
import dotenv from 'dotenv';
import authRoutes from './routes/auth.routes';
import { authMiddleware } from './middleware/auth.middleware';

dotenv.config();

interface MyRequest extends Request {
  user?: {
    id: number;
    username: string;
  };
}

const app = express();
app.use(express.json());

app.use('/auth', authRoutes);

app.get('/dashboard', authMiddleware, (req: MyRequest, res: Response) => {
  console.log(req.user);
  res.json({ message: `Welcome to the dashboard, ${req.user?.username}` });
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
