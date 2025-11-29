import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import Transactions from './components/Transactions';
import Investments from './components/Investments';
import AIAdvisor from './components/AIAdvisor';
import Settings from './components/Settings';
import Goals from './components/Goals';
import { Menu, Plus, X, TrendingUp, TrendingDown, Wallet, Tags, CreditCard, Edit2, Trash2 } from 'lucide-react';
import { TransactionType, Account, Transaction } from './types';
import { MOCK_ACCOUNTS, MOCK_TRANSACTIONS } from './constants';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  // FAB & Modal State
  const [isFabOpen, setIsFabOpen] = useState(false);
  const [activeModal, setActiveModal] = useState<'transaction' | 'investment' | 'category' | 'account' | null>(null);
  
  // Data State
  const [accounts, setAccounts] = useState<Account[]>(MOCK_ACCOUNTS);
  const [transactions, setTransactions] = useState<Transaction[]>(MOCK_TRANSACTIONS);

  // Transaction Modal State
  const [newTransactionType, setNewTransactionType] = useState<TransactionType>(TransactionType.EXPENSE);
  const [newTransactionAccountId, setNewTransactionAccountId] = useState<string>('');
  const [newTransactionAmount, setNewTransactionAmount] = useState<string>('');
  const [newTransactionDescription, setNewTransactionDescription] = useState<string>('');
  const [newTransactionCategoryId, setNewTransactionCategoryId] = useState<string>('');
  // Initialize with today's date in YYYY-MM-DD format (local time)
  const [newTransactionDate, setNewTransactionDate] = useState<string>(() => {
    const now = new Date();
    const offset = now.getTimezoneOffset();
    const localDate = new Date(now.getTime() - (offset * 60 * 1000));
    return localDate.toISOString().split('T')[0];
  });

  // Account Management State
  const [newAccountName, setNewAccountName] = useState('');
  const [newAccountBalance, setNewAccountBalance] = useState('');
  const [newAccountType, setNewAccountType] = useState<Account['type']>('CHECKING');

  // Category Management State
  const [categories, setCategories] = useState<{id: string, name: string, type: 'INCOME' | 'EXPENSE'}[]>([
    { id: '1', name: 'Alimentação', type: 'EXPENSE' },
    { id: '2', name: 'Transporte', type: 'EXPENSE' },
    { id: '3', name: 'Lazer', type: 'EXPENSE' },
    { id: '4', name: 'Moradia', type: 'EXPENSE' },
    { id: '5', name: 'Salário', type: 'INCOME' },
    { id: '6', name: 'Investimentos', type: 'INCOME' },
    { id: '7', name: 'Freelance', type: 'INCOME' }
  ]);
  
  const [newCategoryName, setNewCategoryName] = useState('');
  const [newCategoryType, setNewCategoryType] = useState<'INCOME' | 'EXPENSE'>('EXPENSE');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <Dashboard accounts={accounts} transactions={transactions} onManageAccounts={() => setActiveModal('account')} />;
      case 'transactions': return <Transactions transactions={transactions} />;
      case 'investments': return <Investments />;
      case 'education': return <AIAdvisor />;
      case 'goals': return <Goals />;
      case 'settings': return <Settings />;
      case 'reports': return <div className="p-8 text-center text-slate-500">Funcionalidade de Relatórios em desenvolvimento.</div>;
      default: return <Dashboard accounts={accounts} transactions={transactions} onManageAccounts={() => setActiveModal('account')} />;
    }
  };

  const handleAddCategory = () => {
    if (newCategoryName.trim()) {
      setCategories([...categories, { id: Date.now().toString(), name: newCategoryName, type: newCategoryType }]);
      setNewCategoryName('');
    }
  };

  const handleDeleteCategory = (id: string) => {
    setCategories(categories.filter(c => c.id !== id));
  };

  const handleAddAccount = () => {
    if (newAccountName.trim() && newAccountBalance) {
      const newAccount: Account = {
        id: Date.now().toString(),
        name: newAccountName,
        balance: parseFloat(newAccountBalance),
        type: newAccountType
      };
      setAccounts([...accounts, newAccount]);
      setNewAccountName('');
      setNewAccountBalance('');
    }
  };

  const handleDeleteAccount = (id: string) => {
    setAccounts(accounts.filter(a => a.id !== id));
  };

  const handleSaveTransaction = () => {
    // 1. Validation
    if (!newTransactionAmount || !newTransactionDescription || !newTransactionAccountId || !newTransactionCategoryId) {
      alert("Por favor, preencha todos os campos.");
      return;
    }

    const amountValue = parseFloat(newTransactionAmount);
    if (isNaN(amountValue) || amountValue <= 0) {
      alert("Valor inválido.");
      return;
    }

    // 2. Find Category Name
    const categoryName = categories.find(c => c.id === newTransactionCategoryId)?.name || 'Outros';
    const accountName = accounts.find(a => a.id === newTransactionAccountId)?.name || 'Conta';

    // 3. Update Account Balance
    const updatedAccounts = accounts.map(acc => {
      if (acc.id === newTransactionAccountId) {
        const newBalance = newTransactionType === TransactionType.INCOME
          ? acc.balance + amountValue
          : acc.balance - amountValue;
        return { ...acc, balance: newBalance };
      }
      return acc;
    });

    setAccounts(updatedAccounts);

    // 4. Add to Transactions List
    const newTransaction: Transaction = {
      id: Date.now().toString(),
      date: newTransactionDate,
      description: newTransactionDescription,
      amount: amountValue,
      type: newTransactionType,
      category: categoryName,
      account: accountName
    };

    setTransactions([newTransaction, ...transactions]);

    // 5. Cleanup
    setNewTransactionAmount('');
    setNewTransactionDescription('');
    setNewTransactionCategoryId('');
    closeModal();
  };

  const closeModal = () => {
    setActiveModal(null);
    setIsFabOpen(false);
  };

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden relative">
      
      {/* Sidebar Navigation */}
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        isMobileOpen={isMobileOpen}
        setIsMobileOpen={setIsMobileOpen}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 h-full relative">
        
        {/* Mobile Header */}
        <header className="lg:hidden flex-none flex items-center justify-between p-4 bg-white border-b border-slate-200 z-10">
           <div className="flex items-center">
             <button onClick={() => setIsMobileOpen(true)} className="p-2 -ml-2 text-slate-600">
               <Menu className="w-6 h-6" />
             </button>
             <span className="ml-2 font-bold text-slate-800">Nexus Finance</span>
           </div>
           <div className="w-8 h-8 rounded-full bg-indigo-500 text-white flex items-center justify-center text-xs font-bold">
             JD
           </div>
        </header>

        {/* Dynamic Page Content with Scroll */}
        <main className="flex-1 overflow-y-auto p-4 lg:p-8 custom-scrollbar">
           <div className="max-w-7xl mx-auto h-full">
             {renderContent()}
           </div>
        </main>

        {/* Floating Action Button */}
        <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end space-y-3">
          {isFabOpen && (
            <div className="flex flex-col items-end space-y-3 animate-in fade-in slide-in-from-bottom-4 duration-200">
              <button 
                onClick={() => setActiveModal('category')}
                className="flex items-center px-4 py-2 bg-white text-slate-700 shadow-lg rounded-full hover:bg-slate-50 border border-slate-100 transition-transform hover:scale-105"
              >
                <span className="mr-3 text-sm font-medium">Categorias</span>
                <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center">
                   <Tags className="w-4 h-4 text-orange-600" />
                </div>
              </button>
              <button 
                onClick={() => setActiveModal('account')}
                className="flex items-center px-4 py-2 bg-white text-slate-700 shadow-lg rounded-full hover:bg-slate-50 border border-slate-100 transition-transform hover:scale-105"
              >
                <span className="mr-3 text-sm font-medium">Contas</span>
                <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">
                   <CreditCard className="w-4 h-4 text-blue-600" />
                </div>
              </button>
              <button 
                onClick={() => setActiveModal('investment')}
                className="flex items-center px-4 py-2 bg-white text-slate-700 shadow-lg rounded-full hover:bg-slate-50 border border-slate-100 transition-transform hover:scale-105"
              >
                <span className="mr-3 text-sm font-medium">Investimento</span>
                <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center">
                   <TrendingUp className="w-4 h-4 text-purple-600" />
                </div>
              </button>
              <button 
                 onClick={() => setActiveModal('transaction')}
                 className="flex items-center px-4 py-2 bg-white text-slate-700 shadow-lg rounded-full hover:bg-slate-50 border border-slate-100 transition-transform hover:scale-105"
              >
                <span className="mr-3 text-sm font-medium">Transação</span>
                <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center">
                   <Wallet className="w-4 h-4 text-green-600" />
                </div>
              </button>
            </div>
          )}
          <button 
            onClick={() => setIsFabOpen(!isFabOpen)}
            className={`
              w-14 h-14 rounded-full shadow-xl flex items-center justify-center transition-all duration-300 z-50
              ${isFabOpen ? 'bg-red-500 rotate-45' : 'bg-indigo-600 hover:scale-105'}
            `}
          >
            <Plus className="w-8 h-8 text-white" />
          </button>
        </div>

        {/* MODALS */}
        {activeModal && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in">
            
            {/* Transaction Modal */}
            {activeModal === 'transaction' && (
              <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
                <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50">
                  <h3 className="text-lg font-bold text-slate-800">Nova Transação</h3>
                  <button onClick={closeModal}><X className="w-5 h-5 text-slate-400 hover:text-slate-600"/></button>
                </div>
                <div className="p-6 space-y-4">
                   <div className="grid grid-cols-2 gap-4">
                      <button 
                        onClick={() => setNewTransactionType(TransactionType.INCOME)}
                        className={`flex items-center justify-center py-2 rounded-lg border-2 font-medium transition-colors ${
                          newTransactionType === TransactionType.INCOME 
                            ? 'border-green-500 bg-green-50 text-green-700' 
                            : 'border-slate-200 text-slate-500 hover:bg-slate-50 bg-white'
                        }`}
                      >
                        <TrendingUp className={`w-4 h-4 mr-2 ${newTransactionType === TransactionType.INCOME ? 'text-green-600' : 'text-slate-400'}`}/> Receita
                      </button>
                      <button 
                        onClick={() => setNewTransactionType(TransactionType.EXPENSE)}
                         className={`flex items-center justify-center py-2 rounded-lg border-2 font-medium transition-colors ${
                          newTransactionType === TransactionType.EXPENSE 
                            ? 'border-red-500 bg-red-50 text-red-700' 
                            : 'border-slate-200 text-slate-500 hover:bg-slate-50 bg-white'
                        }`}
                      >
                        <TrendingDown className={`w-4 h-4 mr-2 ${newTransactionType === TransactionType.EXPENSE ? 'text-red-600' : 'text-slate-400'}`}/> Despesa
                      </button>
                   </div>
                   <div>
                     <label className="block text-sm font-medium text-slate-700 mb-1">Valor</label>
                     <div className="relative">
                       <span className="absolute left-3 top-2.5 text-slate-500">R$</span>
                       <input 
                          type="number" 
                          value={newTransactionAmount}
                          onChange={(e) => setNewTransactionAmount(e.target.value)}
                          className="w-full pl-9 pr-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none" 
                          placeholder="0,00" 
                       />
                     </div>
                   </div>
                   <div>
                     <label className="block text-sm font-medium text-slate-700 mb-1">Descrição</label>
                     <input 
                        type="text" 
                        value={newTransactionDescription}
                        onChange={(e) => setNewTransactionDescription(e.target.value)}
                        className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none" 
                        placeholder="Ex: Compras Supermercado" 
                     />
                   </div>
                   
                   {/* Account Selection */}
                   <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Conta / Carteira</label>
                      <select 
                        value={newTransactionAccountId}
                        onChange={(e) => setNewTransactionAccountId(e.target.value)}
                        className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none bg-white"
                      >
                        <option value="">Selecione uma conta...</option>
                        {accounts.map(acc => (
                          <option key={acc.id} value={acc.id}>
                            {acc.name} (R$ {acc.balance.toLocaleString('pt-BR', {minimumFractionDigits: 2})})
                          </option>
                        ))}
                      </select>
                   </div>

                   <div className="grid grid-cols-2 gap-4">
                     <div>
                       <label className="block text-sm font-medium text-slate-700 mb-1">Categoria</label>
                       <select 
                          value={newTransactionCategoryId}
                          onChange={(e) => setNewTransactionCategoryId(e.target.value)}
                          className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none bg-white"
                       >
                          <option value="">Selecione...</option>
                          {categories
                            .filter(c => c.type === newTransactionType) // Filter by selected type (Income/Expense)
                            .map(c => <option key={c.id} value={c.id}>{c.name}</option>)
                          }
                       </select>
                     </div>
                     <div>
                       <label className="block text-sm font-medium text-slate-700 mb-1">Data</label>
                       <input 
                         type="date" 
                         value={newTransactionDate}
                         onChange={(e) => setNewTransactionDate(e.target.value)}
                         className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none" 
                       />
                     </div>
                   </div>
                   <button 
                      onClick={handleSaveTransaction}
                      className="w-full py-3 mt-4 bg-indigo-600 text-white rounded-lg font-bold hover:bg-indigo-700 transition-colors"
                   >
                     Salvar Transação
                   </button>
                </div>
              </div>
            )}

            {/* Investment Modal */}
            {activeModal === 'investment' && (
              <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
                <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50">
                  <h3 className="text-lg font-bold text-slate-800">Novo Investimento</h3>
                  <button onClick={closeModal}><X className="w-5 h-5 text-slate-400 hover:text-slate-600"/></button>
                </div>
                <div className="p-6 space-y-4">
                   <div>
                     <label className="block text-sm font-medium text-slate-700 mb-1">Ticker / Ativo</label>
                     <input type="text" className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none" placeholder="Ex: PETR4" />
                   </div>
                   <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Quantidade</label>
                        <input type="number" className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Preço Unit.</label>
                        <input type="number" className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none" placeholder="R$ 0,00" />
                      </div>
                   </div>
                   <div>
                     <label className="block text-sm font-medium text-slate-700 mb-1">Tipo de Ativo</label>
                     <select className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none bg-white">
                        <option value="STOCK">Ação</option>
                        <option value="FII">Fundo Imobiliário</option>
                        <option value="ETF">ETF</option>
                        <option value="FIXED">Renda Fixa</option>
                     </select>
                   </div>
                   <button className="w-full py-3 mt-4 bg-indigo-600 text-white rounded-lg font-bold hover:bg-indigo-700 transition-colors">
                     Registrar Operação
                   </button>
                </div>
              </div>
            )}

            {/* Categories Management Modal */}
            {activeModal === 'category' && (
              <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[80vh] animate-in zoom-in-95 duration-200">
                <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50">
                  <h3 className="text-lg font-bold text-slate-800">Gerenciar Categorias</h3>
                  <button onClick={closeModal}><X className="w-5 h-5 text-slate-400 hover:text-slate-600"/></button>
                </div>
                
                <div className="p-4 bg-slate-50 border-b border-slate-200">
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Adicionar Nova</label>
                  <div className="flex gap-2">
                    <select 
                      value={newCategoryType}
                      onChange={(e) => setNewCategoryType(e.target.value as 'INCOME' | 'EXPENSE')}
                      className="px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none"
                    >
                      <option value="EXPENSE">Despesa</option>
                      <option value="INCOME">Receita</option>
                    </select>
                    <input 
                      type="text" 
                      value={newCategoryName}
                      onChange={(e) => setNewCategoryName(e.target.value)}
                      placeholder="Nome da categoria"
                      className="flex-1 px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" 
                    />
                    <button 
                      onClick={handleAddCategory}
                      className="p-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
                    >
                      <Plus className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                <div className="flex-1 overflow-y-auto p-4 space-y-2 custom-scrollbar">
                   {categories.map((cat) => (
                     <div key={cat.id} className="flex justify-between items-center p-3 bg-white border border-slate-100 rounded-lg hover:shadow-sm">
                        <div className="flex items-center">
                          <span className={`w-2 h-2 rounded-full mr-3 ${cat.type === 'INCOME' ? 'bg-green-500' : 'bg-red-500'}`}></span>
                          <span className="text-sm font-medium text-slate-700">{cat.name}</span>
                        </div>
                        <div className="flex gap-2">
                           <button className="text-slate-400 hover:text-indigo-600"><Edit2 className="w-4 h-4" /></button>
                           <button onClick={() => handleDeleteCategory(cat.id)} className="text-slate-400 hover:text-red-500"><Trash2 className="w-4 h-4" /></button>
                        </div>
                     </div>
                   ))}
                </div>
              </div>
            )}

            {/* Account Management Modal */}
            {activeModal === 'account' && (
              <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[80vh] animate-in zoom-in-95 duration-200">
                <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50">
                  <h3 className="text-lg font-bold text-slate-800">Gerenciar Contas & Carteiras</h3>
                  <button onClick={closeModal}><X className="w-5 h-5 text-slate-400 hover:text-slate-600"/></button>
                </div>
                
                <div className="p-4 bg-slate-50 border-b border-slate-200">
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Nova Conta</label>
                  <div className="grid grid-cols-2 gap-2 mb-2">
                     <input 
                      type="text" 
                      value={newAccountName}
                      onChange={(e) => setNewAccountName(e.target.value)}
                      placeholder="Nome da Conta"
                      className="col-span-2 px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" 
                    />
                    <select 
                      value={newAccountType}
                      onChange={(e) => setNewAccountType(e.target.value as Account['type'])}
                      className="px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none bg-white"
                    >
                      <option value="CHECKING">Conta Corrente</option>
                      <option value="SAVINGS">Poupança</option>
                      <option value="INVESTMENT">Investimento</option>
                      <option value="WALLET">Carteira Física</option>
                    </select>
                     <div className="relative">
                       <span className="absolute left-3 top-2 text-slate-400 text-xs">R$</span>
                       <input 
                        type="number" 
                        value={newAccountBalance}
                        onChange={(e) => setNewAccountBalance(e.target.value)}
                        placeholder="Saldo Inicial"
                        className="w-full pl-8 px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" 
                      />
                     </div>
                  </div>
                  <button 
                      onClick={handleAddAccount}
                      className="w-full py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 flex items-center justify-center font-medium text-sm"
                    >
                      <Plus className="w-4 h-4 mr-2" /> Adicionar Conta
                  </button>
                </div>

                <div className="flex-1 overflow-y-auto p-4 space-y-2 custom-scrollbar">
                   {accounts.map((acc) => (
                     <div key={acc.id} className="flex justify-between items-center p-3 bg-white border border-slate-100 rounded-lg hover:shadow-sm">
                        <div className="flex items-center">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center mr-3 ${acc.type === 'INVESTMENT' ? 'bg-purple-100 text-purple-600' : 'bg-indigo-100 text-indigo-600'}`}>
                              <Wallet className="w-4 h-4" />
                          </div>
                          <div>
                            <p className="text-sm font-medium text-slate-700">{acc.name}</p>
                            <p className="text-xs text-slate-500">R$ {acc.balance.toLocaleString('pt-BR', {minimumFractionDigits: 2})}</p>
                          </div>
                        </div>
                        <button onClick={() => handleDeleteAccount(acc.id)} className="text-slate-400 hover:text-red-500"><Trash2 className="w-4 h-4" /></button>
                     </div>
                   ))}
                </div>
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
};

export default App;