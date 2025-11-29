import React, { useState } from 'react';
import { MOCK_INVESTMENTS, SECTOR_ALLOCATION } from '../constants';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip, Legend } from 'recharts';
import { TrendingUp, TrendingDown, RefreshCw, Plus, FileText, AlertTriangle } from 'lucide-react';
import { AssetType } from '../types';

const COLORS = ['#4f46e5', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#64748b'];

const Investments: React.FC = () => {
  const [filterType, setFilterType] = useState<string>('ALL');

  // Calculations
  const totalInvested = MOCK_INVESTMENTS.reduce((acc, curr) => acc + (curr.quantity * curr.averagePrice), 0);
  const currentTotalValue = MOCK_INVESTMENTS.reduce((acc, curr) => acc + (curr.quantity * curr.currentPrice), 0);
  const totalPnL = currentTotalValue - totalInvested;
  const totalPnLPercentage = totalInvested > 0 ? (totalPnL / totalInvested) * 100 : 0;

  const filteredAssets = filterType === 'ALL' 
    ? MOCK_INVESTMENTS 
    : MOCK_INVESTMENTS.filter(a => a.type === filterType);

  return (
    <div className="space-y-6 pb-20">
      
      {/* Header & Actions */}
      <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
        <div>
           <h2 className="text-2xl font-bold text-slate-800">Carteira de Investimentos</h2>
           <p className="text-sm text-slate-500">Acompanhe sua evolução patrimonial na B3 e exterior.</p>
        </div>
        <div className="flex gap-2">
          <button className="flex items-center px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg hover:bg-slate-50 text-sm font-medium transition-colors shadow-sm">
            <RefreshCw className="w-4 h-4 mr-2" />
            Sincronizar B3
          </button>
          <button className="flex items-center px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 text-sm font-medium transition-colors shadow-sm">
            <Plus className="w-4 h-4 mr-2" />
            Nova Operação
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 min-w-0">
           <p className="text-sm text-slate-500 font-medium">Patrimônio Atual</p>
           <h3 className="text-3xl font-bold text-slate-800 mt-2">
             R$ {currentTotalValue.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
           </h3>
           <div className="mt-2 text-sm text-slate-400">
             Custo Total: R$ {totalInvested.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
           </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 min-w-0">
           <p className="text-sm text-slate-500 font-medium">Rentabilidade (Carteira)</p>
           <div className="flex items-end mt-2">
             <h3 className={`text-3xl font-bold ${totalPnL >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                {totalPnL >= 0 ? '+' : ''}R$ {Math.abs(totalPnL).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
             </h3>
             <span className={`mb-1 ml-2 text-sm font-medium px-2 py-0.5 rounded ${totalPnL >= 0 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                {totalPnLPercentage.toFixed(2)}%
             </span>
           </div>
           <p className="mt-2 text-sm text-slate-400">Lucro/Prejuízo não realizado</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 min-w-0">
           <p className="text-sm text-slate-500 font-medium">Proventos (Mês)</p>
           <h3 className="text-3xl font-bold text-slate-800 mt-2">
             R$ 145,20
           </h3>
           <div className="mt-2 text-sm flex items-center text-slate-500 cursor-pointer hover:text-indigo-600">
             <FileText className="w-4 h-4 mr-1" />
             Ver Calendário de Dividendos
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Asset Table */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden flex flex-col min-w-0">
          <div className="p-5 border-b border-slate-100 flex justify-between items-center bg-slate-50">
             <h3 className="font-bold text-slate-800">Meus Ativos</h3>
             <div className="flex gap-2">
               {[
                  { label: 'Todos', value: 'ALL' },
                  { label: 'Ações', value: AssetType.STOCK },
                  { label: 'FIIs', value: AssetType.FII }
               ].map(filter => (
                 <button 
                    key={filter.value}
                    onClick={() => setFilterType(filter.value)}
                    className={`px-3 py-1 text-xs font-medium rounded-full transition-colors ${filterType === filter.value ? 'bg-indigo-100 text-indigo-700' : 'text-slate-500 hover:bg-slate-100'}`}
                 >
                   {filter.label}
                 </button>
               ))}
             </div>
          </div>
          <div className="overflow-x-auto flex-1">
            <table className="w-full text-sm text-left">
              <thead className="bg-white text-slate-500 font-medium border-b border-slate-100">
                <tr>
                  <th className="px-5 py-3">Ticker</th>
                  <th className="px-5 py-3 text-right">Qtd</th>
                  <th className="px-5 py-3 text-right">Preço Médio</th>
                  <th className="px-5 py-3 text-right">Preço Atual</th>
                  <th className="px-5 py-3 text-right">Total</th>
                  <th className="px-5 py-3 text-right">Retorno</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredAssets.map((asset) => {
                  const totalVal = asset.quantity * asset.currentPrice;
                  const pnl = (asset.currentPrice - asset.averagePrice) * asset.quantity;
                  const pnlPerc = ((asset.currentPrice - asset.averagePrice) / asset.averagePrice) * 100;
                  
                  return (
                    <tr key={asset.id} className="hover:bg-slate-50 transition-colors">
                      <td className="px-5 py-4">
                        <div className="font-bold text-slate-700">{asset.ticker}</div>
                        <div className="text-xs text-slate-400">{asset.sector}</div>
                      </td>
                      <td className="px-5 py-4 text-right text-slate-600">{asset.quantity}</td>
                      <td className="px-5 py-4 text-right text-slate-600">R$ {asset.averagePrice.toFixed(2)}</td>
                      <td className="px-5 py-4 text-right font-medium text-slate-700">R$ {asset.currentPrice.toFixed(2)}</td>
                      <td className="px-5 py-4 text-right font-bold text-slate-800">R$ {totalVal.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</td>
                      <td className="px-5 py-4 text-right">
                        <div className={`flex flex-col items-end ${pnl >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                          <span className="font-bold flex items-center">
                            {pnl >= 0 ? <TrendingUp className="w-3 h-3 mr-1"/> : <TrendingDown className="w-3 h-3 mr-1"/>}
                            {Math.abs(pnlPerc).toFixed(2)}%
                          </span>
                          <span className="text-xs opacity-80">R$ {pnl.toFixed(2)}</span>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Charts Side */}
        <div className="flex flex-col gap-6 min-w-0">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 min-w-0">
            <h3 className="font-bold text-slate-800 mb-4">Alocação por Setor</h3>
            {/* FIX: Explicit style container and minWidth for ResponsiveContainer */}
            <div style={{ width: '100%', height: 300, position: 'relative' }}>
              <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                <PieChart>
                  <Pie
                    data={SECTOR_ALLOCATION}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {SECTOR_ALLOCATION.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <RechartsTooltip />
                  <Legend iconSize={8} wrapperStyle={{fontSize: '11px'}} verticalAlign="bottom" />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-indigo-50 border border-indigo-100 p-5 rounded-xl">
            <div className="flex items-start">
               <AlertTriangle className="w-5 h-5 text-indigo-600 mt-0.5 mr-3 flex-shrink-0" />
               <div>
                 <h4 className="text-indigo-900 font-bold text-sm">Alerta de Balanceamento</h4>
                 <p className="text-indigo-700 text-xs mt-1">
                   Sua exposição ao setor de Energia está 5% acima do ideal definido. Considere aportar em Logística.
                 </p>
                 <button className="mt-3 text-xs font-semibold text-indigo-700 hover:text-indigo-900 underline">
                   Ver Análise de Risco
                 </button>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Investments;