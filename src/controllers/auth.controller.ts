import { Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import { User } from '../models/User';

const generateToken = (id: string) => {
  const secret = process.env.JWT_SECRET;

   const token = jwt.sign(
      { userId: id },
      process.env.JWT_SECRET ?? "",
      { expiresIn: "24h" }
    );

  if (!secret) {
    throw new Error('JWT_SECRET is not defined in environment variables');
  }
  return token;
};

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    // Check if user exists
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // Check password
    if (typeof user.comparePassword !== 'function') {
      return res.status(500).json({ message: 'Password comparison not implemented' });
    }
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // Check if user is active
    if (user.status !== 'Active') {
      return res.status(401).json({ message: 'Account is inactive' });
    }

    // Generate token
    const token = generateToken(user._id.toString());
    // Generate JWT token
    // const token = jwt.sign({ userId: user._id }, process.env.JWT_KEY ?? "", {
    //   expiresIn: "2d",
    // });

    //const token = jwt.sign({ id: user._id }, process.env.JWT_KEY ?? "", { expiresIn: '1h' });

    res.json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        status: user.status
      }
    });
  } catch (error: any) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const register = async (req: Request, res: Response) => {
  try {
    const { name, email, password, role } = req.body;

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists' });
    }

    // Create new user
    const user = new User({
      name,
      email,
      password,
      role: role || 'Service Engineer'
    });

    await user.save();

    // Generate token
    const token = generateToken(user.id.toString());

    res.status(201).json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        status: user.status
      }
    });
  } catch (error: any) {
    console.error('Register error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};