// src/routes/user.routes.ts
import { Router } from 'express';
import { getUsers, createUser, updateUser, deleteUser } from '../controllers/user.controller';
import { auth } from '../middleware/auth.middleware';
import { requireSuperAdmin } from '../middleware/role.middleware';

const router = Router();

router.use(auth); // All routes require authentication
router.use(requireSuperAdmin); // All routes require Super Admin role

router.get('/', getUsers);
router.post('/', createUser);
router.put('/:id', updateUser);
router.delete('/:id', deleteUser);

export default router;