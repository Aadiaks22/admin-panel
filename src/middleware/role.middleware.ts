// src/middleware/role.middleware.ts
import { Response, NextFunction } from 'express';
import { AuthRequest } from './auth.middleware';

export const requireSuperAdmin = (req: AuthRequest, res: Response, next: NextFunction) => {
  if (req.user?.role !== 'Super Admin') {
    return res.status(403).json({ message: 'Access denied. Super Admin required.' });
  }
  next();
};