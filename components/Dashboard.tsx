import React, { useMemo } from 'react';
import { 
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  AreaChart, Area, PieChart, Pie, Cell, Legend
} from 'recharts';
import { ArrowUpRight, ArrowDownRight, Wallet, DollarSign } from 'lucide-react';
import { MONTHLY_DATA } from '../constants';
import { TransactionType, Account, Transaction } from '../types';

const COLORS = ['#4f46e5', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#64748b'];

interface DashboardProps {
  accounts: Account[];
  transactions: Transaction[];
  onManageAccounts: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ accounts, transactions, onManageAccounts }) => {
  
  const totalBalance = accounts.reduce((acc, curr) => acc + curr.balance, 0);
  
  // Logic to calculate Income/Expense for the current month
  // We use the current system date to filter transactions
  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();

  const transactionsThisMonth = transactions.filter(t => {
    // Robust date parsing
    const parts = t.date.split('-'); // Assumes YYYY-MM-DD
    const tYear = parseInt(parts[0]);
    const tMonth = parseInt(parts[1]) - 1; // Months are 0-indexed in JS Date
    return tMonth === currentMonth && tYear === currentYear;
  });

  const incomeThisMonth = transactionsThisMonth
    .filter(t => t.type === TransactionType.INCOME)
    .reduce((acc, t) => acc + t.amount, 0);

  const expenseThisMonth = transactionsThisMonth
    .filter(t => t.type === TransactionType.EXPENSE)
    .reduce((acc, t) => acc + t.amount, 0);

  // Group transactions for Pie Charts (Expense)
  const expenseData = useMemo(() => {
    const data: Record<string, number> = {};
    transactions
      .filter(t => t.type === TransactionType.EXPENSE)
      .forEach(t => {
        if (data[t.category]) {
          data[t.category] += t.amount;
        } else {
          data[t.category] = t.amount;
        }
      });
    return Object.keys(data).map(key => ({ name: key, value: data[key] }));
  }, [transactions]);

  // Group transactions for Pie Charts (Income)
  const incomeData = useMemo(() => {
    const data: Record<string, number> = {};
    transactions
      .filter(t => t.type === TransactionType.INCOME)
      .forEach(t => {
        if (data[t.category]) {
          data[t.category] += t.amount;
        } else {
          data[t.category] = t.amount;
        }
      });
    return Object.keys(data).map(key => ({ name: key, value: data[key] }));
  }, [transactions]);

  return (
    <div className="space-y-6 pb-20">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-slate-800">Visão Geral</h2>
        <div className="text-sm text-slate-500">
           {new Date().toLocaleDateString('pt-BR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 min-w-0">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-slate-500">Saldo Total</p>
              <h3 className="text-2xl font-bold text-slate-800 mt-1">
                R$ {totalBalance.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
              </h3>
            </div>
            <div className="p-2 bg-indigo-50 rounded-lg">
              <Wallet className="w-5 h-5 text-indigo-600" />
            </div>
          </div>
          <div className="mt-4 flex items-center text-sm">
            <span className="text-green-500 flex items-center font-medium">
              <ArrowUpRight className="w-4 h-4 mr-1" /> +2.5%
            </span>
            <span className="text-slate-400 ml-2">vs. mês passado</span>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 min-w-0">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-slate-500">Receitas (Mês)</p>
              <h3 className="text-2xl font-bold text-slate-800 mt-1">
                R$ {incomeThisMonth.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
              </h3>
            </div>
            <div className="p-2 bg-green-50 rounded-lg">
              <ArrowUpRight className="w-5 h-5 text-green-600" />
            </div>
          </div>
          <div className="mt-4 flex items-center text-sm">
            <span className="text-slate-400">Total acumulado</span>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 min-w-0">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-slate-500">Despesas (Mês)</p>
              <h3 className="text-2xl font-bold text-slate-800 mt-1">
                R$ {expenseThisMonth.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
              </h3>
            </div>
            <div className="p-2 bg-red-50 rounded-lg">
              <ArrowDownRight className="w-5 h-5 text-red-600" />
            </div>
          </div>
          <div className="mt-4 flex items-center text-sm">
            <span className="text-red-500 font-medium">
               {incomeThisMonth > 0 ? ((expenseThisMonth / incomeThisMonth) * 100).toFixed(0) : 0}%
            </span>
            <span className="text-slate-400 ml-2">das receitas</span>
          </div>
        </div>

         <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 min-w-0">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-slate-500">Investimentos</p>
              <h3 className="text-2xl font-bold text-slate-800 mt-1">
                R$ 54.000,00
              </h3>
            </div>
            <div className="p-2 bg-purple-50 rounded-lg">
              <DollarSign className="w-5 h-5 text-purple-600" />
            </div>
          </div>
          <div className="mt-4 flex items-center text-sm">
            <span className="text-green-500 flex items-center font-medium">
              <ArrowUpRight className="w-4 h-4 mr-1" /> +1.2%
            </span>
            <span className="text-slate-400 ml-2">hoje</span>
          </div>
        </div>
      </div>

      {/* Main Chart Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-slate-100 min-w-0">
          <h3 className="text-lg font-bold text-slate-800 mb-6">Fluxo de Caixa (Semestral)</h3>
          {/* FIX: Explicit style container to ensure Recharts has dimensions. Added relative position and minWidth on ResponsiveContainer */}
          <div style={{ width: '100%', height: 320, position: 'relative' }}>
             <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                <AreaChart data={MONTHLY_DATA}>
                  <defs>
                    <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorExpense" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#ef4444" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  />
                  <Area type="monotone" dataKey="income" name="Receita" stroke="#10b981" fillOpacity={1} fill="url(#colorIncome)" strokeWidth={2} />
                  <Area type="monotone" dataKey="expense" name="Despesa" stroke="#ef4444" fillOpacity={1} fill="url(#colorExpense)" strokeWidth={2} />
                </AreaChart>
             </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex flex-col min-w-0">
           <h3 className="text-lg font-bold text-slate-800 mb-4">Minhas Contas</h3>
           <div className="space-y-4 flex-1 overflow-y-auto max-h-[300px] custom-scrollbar">
             {accounts.map(account => (
               <div key={account.id} className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100">
                 <div className="flex items-center">
                   <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${account.type === 'INVESTMENT' ? 'bg-purple-100 text-purple-600' : 'bg-indigo-100 text-indigo-600'}`}>
                      <Wallet className="w-5 h-5" />
                   </div>
                   <div className="ml-3">
                     <p className="text-sm font-medium text-slate-800 line-clamp-1">{account.name}</p>
                     <p className="text-xs text-slate-500 capitalize">{account.type.toLowerCase()}</p>
                   </div>
                 </div>
                 <span className="font-semibold text-slate-700 whitespace-nowrap">
                   R$ {account.balance.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                 </span>
               </div>
             ))}
           </div>
           <button 
              onClick={onManageAccounts}
              className="w-full py-2 mt-4 text-sm text-indigo-600 font-medium border border-indigo-200 rounded-lg hover:bg-indigo-50 transition-colors"
           >
             Gerenciar Contas
           </button>
        </div>
      </div>

      {/* Category Breakdown Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 min-w-0">
           <h3 className="text-lg font-bold text-slate-800 mb-4">Despesas por Categoria</h3>
           {expenseData.length > 0 ? (
             <div style={{ width: '100%', height: 300, position: 'relative' }}>
               <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                 <PieChart>
                   <Pie
                     data={expenseData}
                     cx="50%"
                     cy="50%"
                     innerRadius={60}
                     outerRadius={80}
                     paddingAngle={5}
                     dataKey="value"
                   >
                     {expenseData.map((entry, index) => (
                       <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                     ))}
                   </Pie>
                   <Tooltip />
                   <Legend verticalAlign="bottom" height={36} />
                 </PieChart>
               </ResponsiveContainer>
             </div>
           ) : (
             <div className="h-64 flex items-center justify-center text-slate-400 bg-slate-50 rounded-lg border border-dashed border-slate-200">
               Nenhuma despesa registrada.
             </div>
           )}
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 min-w-0">
           <h3 className="text-lg font-bold text-slate-800 mb-4">Receitas por Categoria</h3>
           {incomeData.length > 0 ? (
             <div style={{ width: '100%', height: 300, position: 'relative' }}>
               <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                 <PieChart>
                   <Pie
                     data={incomeData}
                     cx="50%"
                     cy="50%"
                     innerRadius={60}
                     outerRadius={80}
                     paddingAngle={5}
                     dataKey="value"
                   >
                     {incomeData.map((entry, index) => (
                       <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                     ))}
                   </Pie>
                   <Tooltip />
                   <Legend verticalAlign="bottom" height={36} />
                 </PieChart>
               </ResponsiveContainer>
             </div>
           ) : (
             <div className="h-64 flex items-center justify-center text-slate-400 bg-slate-50 rounded-lg border border-dashed border-slate-200">
               Nenhuma receita registrada.
             </div>
           )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;