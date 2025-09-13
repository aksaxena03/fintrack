import { Request, Response } from 'express';
import Transaction, { ITransaction } from '../models/Transaction';

// Get all transactions
export const getAllTransactions = async (req: Request, res: Response): Promise<void> => {
  try {
    const transactions = await Transaction.find().sort({ date: -1 });
    res.status(200).json({
      success: true,
      count: transactions.length,
      data: transactions
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Server Error'
    });
  }
};

// Get single transaction
export const getTransaction = async (req: Request, res: Response): Promise<void> => {
  try {
    const transaction = await Transaction.findById(req.params.id);
    
    if (!transaction) {
      res.status(404).json({
        success: false,
        error: 'Transaction not found'
      });
      return;
    }

    res.status(200).json({
      success: true,
      data: transaction
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Server Error'
    });
  }
};

// Create new transaction
export const createTransaction = async (req: Request, res: Response): Promise<void> => {
  try {
    const { title, amount, date, category } = req.body;

    // Basic validation
    if (!title || !amount || !category) {
      res.status(400).json({
        success: false,
        error: 'Please provide title, amount, and category'
      });
      return;
    }

    const transaction = await Transaction.create({
      title,
      amount,
      date: date || new Date(),
      category
    });

    res.status(201).json({
      success: true,
      data: transaction
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: 'Invalid data provided'
    });
  }
};

// Update transaction
export const updateTransaction = async (req: Request, res: Response): Promise<void> => {
  try {
    const { title, amount, date, category } = req.body;
    
    const transaction = await Transaction.findByIdAndUpdate(
      req.params.id,
      { title, amount, date, category },
      { new: true, runValidators: true }
    );

    if (!transaction) {
      res.status(404).json({
        success: false,
        error: 'Transaction not found'
      });
      return;
    }

    res.status(200).json({
      success: true,
      data: transaction
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: 'Invalid data provided'
    });
  }
};

// Delete transaction
export const deleteTransaction = async (req: Request, res: Response): Promise<void> => {
  try {
    const transaction = await Transaction.findByIdAndDelete(req.params.id);

    if (!transaction) {
      res.status(404).json({
        success: false,
        error: 'Transaction not found'
      });
      return;
    }

    res.status(200).json({
      success: true,
      data: {}
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Server Error'
    });
  }
};
