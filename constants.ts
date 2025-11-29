import { Account, AssetType, Goal, InvestmentAsset, Transaction, TransactionType } from './types';

// Helper to get dynamic dates so the app always looks "live"
const getRelativeDate = (daysOffset: number) => {
  const date = new Date();
  date.setDate(date.getDate() + daysOffset);
  return date.toISOString().split('T')[0]; // YYYY-MM-DD
};

export const MOCK_ACCOUNTS: Account[] = [
  { id: '1', name: 'Banco Principal', balance: 12450.00, type: 'CHECKING' },
  { id: '2', name: 'Reserva de Emergência', balance: 45000.00, type: 'SAVINGS' },
  { id: '3', name: 'Corretora Invest', balance: 2500.50, type: 'INVESTMENT' },
  { id: '4', name: 'Carteira Física', balance: 350.00, type: 'WALLET' },
];

// Transactions with dynamic dates to ensure Dashboard shows data for "Current Month"
export const MOCK_TRANSACTIONS: Transaction[] = [
  { id: 't1', date: getRelativeDate(0), description: 'Supermercado Mensal', amount: 1250.00, type: TransactionType.EXPENSE, category: 'Alimentação', account: 'Banco Principal' },
  { id: 't2', date: getRelativeDate(-2), description: 'Salário Mensal', amount: 8500.00, type: TransactionType.INCOME, category: 'Salário', account: 'Banco Principal' },
  { id: 't3', date: getRelativeDate(-5), description: 'Combustível', amount: 250.00, type: TransactionType.EXPENSE, category: 'Transporte', account: 'Banco Principal' },
  { id: 't4', date: getRelativeDate(-10), description: 'Dividendo PETR4', amount: 45.20, type: TransactionType.INCOME, category: 'Investimentos', account: 'Corretora Invest' },
  { id: 't5', date: getRelativeDate(-12), description: 'Jantar Fora', amount: 180.00, type: TransactionType.EXPENSE, category: 'Lazer', account: 'Banco Principal' },
  { id: 't6', date: getRelativeDate(-25), description: 'Internet', amount: 120.00, type: TransactionType.EXPENSE, category: 'Moradia', account: 'Banco Principal' },
];

export const MOCK_INVESTMENTS: InvestmentAsset[] = [
  { id: 'inv1', ticker: 'PETR4', type: AssetType.STOCK, quantity: 200, averagePrice: 32.50, currentPrice: 36.80, sector: 'Energia', lastUpdate: new Date().toISOString() },
  { id: 'inv2', ticker: 'VALE3', type: AssetType.STOCK, quantity: 150, averagePrice: 68.00, currentPrice: 64.20, sector: 'Mineração', lastUpdate: new Date().toISOString() },
  { id: 'inv3', ticker: 'HGLG11', type: AssetType.FII, quantity: 50, averagePrice: 160.00, currentPrice: 162.50, sector: 'Logística', lastUpdate: new Date().toISOString() },
  { id: 'inv4', ticker: 'IVVB11', type: AssetType.ETF, quantity: 30, averagePrice: 280.00, currentPrice: 310.00, sector: 'Internacional', lastUpdate: new Date().toISOString() },
  { id: 'inv5', ticker: 'WEGE3', type: AssetType.STOCK, quantity: 100, averagePrice: 38.00, currentPrice: 42.00, sector: 'Indústria', lastUpdate: new Date().toISOString() },
];

export const MOCK_GOALS: Goal[] = [
  { id: 'g1', name: 'Viagem Europa', targetAmount: 20000, currentAmount: 8500, deadline: '2025-06-01', color: 'bg-blue-500' },
  { id: 'g2', name: 'Carro Novo', targetAmount: 80000, currentAmount: 15000, deadline: '2026-01-01', color: 'bg-purple-500' },
  { id: 'g3', name: 'Reserva 6 Meses', targetAmount: 50000, currentAmount: 45000, deadline: '2024-12-31', color: 'bg-green-500' },
];

export const MONTHLY_DATA = [
  { name: 'Jan', income: 8200, expense: 4500 },
  { name: 'Fev', income: 8500, expense: 5200 },
  { name: 'Mar', income: 8300, expense: 4100 },
  { name: 'Abr', income: 9000, expense: 6500 },
  { name: 'Mai', income: 8500, expense: 4800 }, 
  { name: 'Jun', income: 9200, expense: 5100 },
];

export const SECTOR_ALLOCATION = [
  { name: 'Energia', value: 25 },
  { name: 'Mineração', value: 20 },
  { name: 'Logística', value: 15 },
  { name: 'Tecnologia', value: 10 },
  { name: 'Indústria', value: 15 },
  { name: 'Outros', value: 15 },
];