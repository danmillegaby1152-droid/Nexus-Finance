import React from 'react';
import { Database, Shield, Server, Layers } from 'lucide-react';

const Settings: React.FC = () => {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <h2 className="text-2xl font-bold text-slate-800">Configurações e Arquitetura do Sistema</h2>

      <div className="grid grid-cols-1 gap-6">
        
        {/* Technical Architecture Section (Per Prompt Requirement) */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <div className="flex items-center mb-4">
             <div className="p-2 bg-indigo-100 rounded-lg mr-3">
               <Layers className="w-5 h-5 text-indigo-600" />
             </div>
             <h3 className="text-lg font-bold text-slate-800">Arquitetura Sugerida (Fullstack)</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm text-slate-600">
             <div>
                <h4 className="font-bold text-slate-800 mb-2 flex items-center"><Server className="w-4 h-4 mr-2"/> Backend & API</h4>
                <ul className="list-disc pl-5 space-y-2">
                  <li><strong>Node.js + NestJS:</strong> Framework robusto e escalável para a API REST.</li>
                  <li><strong>PostgreSQL:</strong> Banco de dados relacional principal.</li>
                  <li><strong>Prisma ORM:</strong> Para type-safety na camada de dados.</li>
                  <li><strong>Redis:</strong> Cache para cotações de ações e sessões.</li>
                  <li><strong>Auth0 / Firebase Auth:</strong> Autenticação JWT segura.</li>
                </ul>
             </div>

             <div>
                <h4 className="font-bold text-slate-800 mb-2 flex items-center"><Database className="w-4 h-4 mr-2"/> Modelagem de Dados (Schema)</h4>
                <div className="bg-slate-900 text-slate-300 p-4 rounded-lg font-mono text-xs overflow-x-auto">
{`// TABLE: users
id: uuid (PK)
email: varchar(unique)
password_hash: varchar
two_factor_enabled: boolean

// TABLE: investments
id: uuid (PK)
user_id: uuid (FK)
ticker: varchar
avg_price: decimal
quantity: integer
current_price: decimal (updated by cron)

// TABLE: transactions
id: uuid (PK)
account_id: uuid (FK)
amount: decimal
type: enum('INCOME','EXPENSE')
category_id: uuid (FK)
date: timestamp`}
                </div>
             </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
           <div className="flex items-center mb-4">
             <div className="p-2 bg-green-100 rounded-lg mr-3">
               <Shield className="w-5 h-5 text-green-600" />
             </div>
             <h3 className="text-lg font-bold text-slate-800">Segurança</h3>
          </div>
          <p className="text-sm text-slate-600 mb-4">
            Este aplicativo utiliza criptografia ponta-a-ponta para dados sensíveis. O armazenamento local de chaves de API é feito apenas em memória durante a sessão.
          </p>
          <div className="flex items-center justify-between py-3 border-t border-slate-100">
            <span className="text-sm font-medium text-slate-700">Autenticação de Dois Fatores (2FA)</span>
            <button className="px-4 py-2 bg-indigo-50 text-indigo-700 rounded-lg text-sm font-medium hover:bg-indigo-100">Ativar</button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Settings;