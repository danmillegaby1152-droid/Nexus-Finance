export enum TransactionType {
  INCOME = 'INCOME',
  EXPENSE = 'EXPENSE',
  TRANSFER = 'TRANSFER'
}

export enum AssetType {
  STOCK = 'STOCK', // Ações
  FII = 'FII', // Fundos Imobiliários
  ETF = 'ETF',
  FIXED_INCOME = 'FIXED_INCOME'
}

export interface Transaction {
  id: string;
  date: string;
  description: string;
  amount: number;
  type: TransactionType;
  category: string;
  account: string;
}

export interface InvestmentAsset {
  id: string;
  ticker: string; // e.g., PETR4, AAPL
  type: AssetType;
  quantity: number;
  averagePrice: number; // Preço Médio
  currentPrice: number; // Cotação Atual
  sector: string;
  lastUpdate: string;
}

export interface Account {
  id: string;
  name: string;
  balance: number;
  type: 'CHECKING' | 'SAVINGS' | 'INVESTMENT' | 'WALLET';
}

export interface FinancialSummary {
  totalBalance: number;
  monthlyIncome: number;
  monthlyExpense: number;
  savingsRate: number;
}

export interface Goal {
  id: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  deadline: string;
  color: string;
}