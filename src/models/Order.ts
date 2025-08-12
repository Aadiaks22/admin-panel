// src/models/Order.ts
import mongoose, { Document, Schema } from 'mongoose';

export interface IOrder extends Document {
  customerName: string;
  customerPhone: string;
  customerAddress: string;
  productId: mongoose.Types.ObjectId;
  productName: string;
  assignedEngineerId: mongoose.Types.ObjectId;
  assignedEngineerName: string;
  status: 'Pending' | 'In Progress' | 'Completed' | 'Cancelled';
  priority: 'Low' | 'Medium' | 'High';
  description: string;
  createdDate: Date;
  updatedDate: Date;
}

const OrderSchema = new Schema<IOrder>({
  customerName: { type: String, required: true, trim: true },
  customerPhone: { type: String, required: true },
  customerAddress: { type: String, required: true },
  productId: { type: Schema.Types.ObjectId, ref: 'Product', required: true },
  productName: { type: String, required: true },
  assignedEngineerId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  assignedEngineerName: { type: String, required: true },
  status: { 
    type: String, 
    enum: ['Pending', 'In Progress', 'Completed', 'Cancelled'], 
    default: 'Pending' 
  },
  priority: { 
    type: String, 
    enum: ['Low', 'Medium', 'High'], 
    default: 'Medium' 
  },
  description: { type: String, default: '' },
  createdDate: { type: Date, default: Date.now },
  updatedDate: { type: Date, default: Date.now }
});

// Update the updatedDate on save
OrderSchema.pre('save', function(next) {
  this.updatedDate = new Date();
  next();
});

export const Order = mongoose.model<IOrder>('Order', OrderSchema);