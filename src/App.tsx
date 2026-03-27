import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LayoutDashboard, 
  Home, 
  Users, 
  TrendingUp, 
  Calendar as CalendarIcon, 
  Search, 
  Bell, 
  ChevronRight, 
  Plus,
  Star,
  MapPin,
  Bed,
  Maximize,
  Share2,
  Heart,
  ArrowLeft,
  ReceiptText,
  Settings,
  UserCircle
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  ResponsiveContainer, 
  Cell 
} from 'recharts';
import { cn } from './lib/utils';
import { Screen } from './types';
import { PROPERTIES, AGENTS, SALES, APPOINTMENTS, PERFORMANCE } from './constants';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('dashboard');

  const renderScreen = () => {
    switch (currentScreen) {
      case 'dashboard':
        return <Dashboard />;
      case 'properties':
        return <Properties />;
      case 'agents':
        return <Agents />;
      case 'sales':
        return <SalesScreen />;
      case 'calendar':
        return <CalendarScreen />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-[#f6f7f8] text-slate-900 font-sans pb-24 max-w-md mx-auto shadow-2xl relative overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentScreen}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.2 }}
        >
          {renderScreen()}
        </motion.div>
      </AnimatePresence>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-white border-t border-slate-200 px-6 pb-8 pt-3 flex items-center justify-between z-50">
        <NavItem 
          icon={<LayoutDashboard size={24} />} 
          label="Inicio" 
          active={currentScreen === 'dashboard'} 
          onClick={() => setCurrentScreen('dashboard')} 
        />
        <NavItem 
          icon={<Home size={24} />} 
          label="Propiedades" 
          active={currentScreen === 'properties'} 
          onClick={() => setCurrentScreen('properties')} 
        />
        
        <div className="relative -top-8">
          <button className="bg-[#196ee6] size-14 rounded-full flex items-center justify-center text-white shadow-lg shadow-blue-400/40 border-4 border-[#f6f7f8]">
            <Plus size={32} />
          </button>
        </div>

        <NavItem 
          icon={<Users size={24} />} 
          label="Agentes" 
          active={currentScreen === 'agents'} 
          onClick={() => setCurrentScreen('agents')} 
        />
        <NavItem 
          icon={<TrendingUp size={24} />} 
          label="Reportes" 
          active={currentScreen === 'sales'} 
          onClick={() => setCurrentScreen('sales')} 
        />
      </nav>
    </div>
  );
}

function NavItem({ icon, label, active, onClick }: { icon: React.ReactNode, label: string, active: boolean, onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={cn(
        "flex flex-col items-center gap-1 transition-colors",
        active ? "text-[#196ee6]" : "text-slate-400"
      )}
    >
      {icon}
      <span className={cn("text-[10px]", active ? "font-bold" : "font-medium")}>{label}</span>
    </button>
  );
}

function Dashboard() {
  return (
    <div className="flex flex-col">
      {/* Header */}
      <header className="flex items-center bg-white p-4 sticky top-0 z-10 border-b border-slate-200 justify-between">
        <div className="flex size-10 shrink-0 items-center overflow-hidden rounded-full border border-slate-200">
          <img 
            src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=100&q=80" 
            alt="User" 
            className="size-full object-cover"
          />
        </div>
        <div className="flex-1 px-3">
          <h1 className="text-slate-900 text-lg font-bold leading-tight tracking-tight">Panel Inmobiliario</h1>
          <p className="text-xs text-slate-500">Buenos días, Alejandro</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="flex size-10 items-center justify-center rounded-full bg-slate-100 text-slate-600">
            <Search size={20} />
          </button>
          <button className="relative flex size-10 items-center justify-center rounded-full bg-slate-100 text-slate-600">
            <Bell size={20} />
            <span className="absolute top-2.5 right-2.5 size-2 bg-red-500 rounded-full border-2 border-white"></span>
          </button>
        </div>
      </header>

      {/* Metrics */}
      <div className="flex flex-col gap-4 p-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="flex flex-col gap-2 rounded-xl p-4 bg-white border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between">
              <Users size={20} className="text-[#196ee6]" />
              <span className="text-emerald-600 text-xs font-bold">+2%</span>
            </div>
            <div>
              <p className="text-slate-500 text-xs font-medium uppercase tracking-wider">Agentes</p>
              <p className="text-slate-900 text-2xl font-bold">24</p>
            </div>
          </div>
          <div className="flex flex-col gap-2 rounded-xl p-4 bg-white border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between">
              <Home size={20} className="text-[#196ee6]" />
              <span className="text-rose-600 text-xs font-bold">-1%</span>
            </div>
            <div>
              <p className="text-slate-500 text-xs font-medium uppercase tracking-wider">Captaciones</p>
              <p className="text-slate-900 text-2xl font-bold">12</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2 rounded-xl p-5 bg-[#196ee6] text-white shadow-lg shadow-blue-400/20">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="bg-white/20 p-2 rounded-lg">
                <TrendingUp size={20} />
              </div>
              <p className="text-white/80 text-sm font-medium">Ventas Totales del Mes</p>
            </div>
            <span className="bg-white/20 px-2 py-1 rounded text-[10px] font-bold uppercase tracking-widest">+5.2%</span>
          </div>
          <div className="mt-2">
            <p className="text-3xl font-bold tracking-tight">8 Propiedades</p>
            <p className="text-white/70 text-sm mt-1">Valor estimado: $2.4M USD</p>
          </div>
        </div>
      </div>

      {/* Performance Chart */}
      <div className="px-4 py-2">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-slate-900 text-lg font-bold">Rendimiento Anual</h2>
          <button className="text-[#196ee6] text-sm font-semibold flex items-center gap-1">
            Detalles <ChevronRight size={16} />
          </button>
        </div>
        <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm h-48">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={PERFORMANCE}>
              <XAxis 
                dataKey="month" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fontSize: 10, fontWeight: 700, fill: '#94a3b8' }}
                dy={10}
              />
              <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                {PERFORMANCE.map((entry, index) => (
                  <Cell 
                    key={`cell-${index}`} 
                    fill={entry.month === 'MAY' ? '#196ee6' : '#e2e8f0'} 
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="px-4 py-4">
        <h2 className="text-slate-900 text-lg font-bold mb-4">Actividad de Agentes</h2>
        <div className="flex flex-col gap-3">
          {AGENTS.slice(0, 3).map((agent, i) => (
            <div key={agent.id} className="flex items-center gap-3 p-3 bg-white rounded-xl border border-slate-200 shadow-sm">
              <div className="size-10 rounded-full overflow-hidden shrink-0">
                <img src={agent.imageUrl} alt={agent.name} className="size-full object-cover" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold text-slate-900">{agent.name}</p>
                <p className="text-xs text-slate-500">
                  {i === 0 ? 'Captó "Villa Aurora" en Polanco' : i === 1 ? 'Venta cerrada: Loft Industrial' : 'Nueva visita programada'}
                </p>
              </div>
              <div className="text-right">
                <p className="text-[10px] text-slate-400 font-medium">Hace {i === 0 ? '12m' : i === 1 ? '1h' : '3h'}</p>
                {i === 0 && <span className="inline-block size-2 bg-[#196ee6] rounded-full mt-1"></span>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Properties() {
  return (
    <div className="flex flex-col">
      <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-slate-200 px-4 pt-10 pb-4">
        <div className="flex items-center justify-between mb-4">
          <button className="text-[#196ee6]"><ArrowLeft size={24} /></button>
          <h1 className="text-lg font-bold tracking-tight">Propiedades</h1>
          <div className="flex gap-3">
            <Bell size={24} className="text-slate-600" />
            <Search size={24} className="text-slate-600" />
          </div>
        </div>
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
          <button className="flex h-9 shrink-0 items-center justify-center rounded-full bg-[#196ee6] text-white px-4 text-sm font-medium">Todos</button>
          <button className="flex h-9 shrink-0 items-center justify-center gap-x-2 rounded-full bg-slate-200 text-slate-700 px-4 text-sm font-medium">
            Disponible <ChevronRight size={16} className="rotate-90" />
          </button>
          <button className="flex h-9 shrink-0 items-center justify-center gap-x-2 rounded-full bg-slate-200 text-slate-700 px-4 text-sm font-medium">
            Reservado <ChevronRight size={16} className="rotate-90" />
          </button>
        </div>
      </header>

      <div className="px-4 py-3 bg-white">
        <div className="flex w-full items-center rounded-xl bg-slate-100 px-4 py-2">
          <Search size={20} className="text-slate-500 mr-2" />
          <input 
            className="w-full border-none bg-transparent focus:ring-0 text-sm placeholder:text-slate-500" 
            placeholder="Buscar por dirección o agente..." 
            type="text"
          />
        </div>
      </div>

      <main className="flex-1 px-4 space-y-4 pb-4">
        {PROPERTIES.map(prop => (
          <div key={prop.id} className="bg-white rounded-xl overflow-hidden shadow-sm border border-slate-100">
            <div className="relative h-48 w-full">
              <img src={prop.imageUrl} alt={prop.address} className="size-full object-cover" />
              <div className={cn(
                "absolute top-3 left-3 text-white text-[10px] font-bold uppercase px-2 py-1 rounded-md",
                prop.status === 'available' ? "bg-green-500" : "bg-amber-500"
              )}>
                {prop.status === 'available' ? 'Disponible' : 'Reservado'}
              </div>
              <div className="absolute top-3 right-3 bg-black/40 backdrop-blur-sm text-white p-1.5 rounded-full">
                <Heart size={16} />
              </div>
            </div>
            <div className="p-4">
              <div className="flex justify-between items-start mb-1">
                <h3 className="text-base font-bold text-slate-900 truncate flex-1">{prop.address}</h3>
                <p className="text-[#196ee6] font-bold text-base ml-2">{prop.price.toLocaleString('es-ES')} €</p>
              </div>
              <div className="flex items-center gap-2 text-slate-500 text-xs mb-3">
                <UserCircle size={14} />
                <span>Agente: {prop.agent}</span>
                <span className="mx-1">•</span>
                <span>{prop.rooms} Hab • {prop.area}m²</span>
              </div>
              <div className="flex gap-2">
                <button className="flex-1 bg-[#196ee6] text-white py-2 rounded-lg text-sm font-semibold">Gestionar</button>
                <button className="px-3 bg-slate-100 text-slate-700 py-2 rounded-lg">
                  <Share2 size={18} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </main>
    </div>
  );
}

function Agents() {
  return (
    <div className="flex flex-col bg-white">
      <header className="sticky top-0 z-10 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="flex items-center p-4 justify-between">
          <div className="flex items-center gap-2">
            <Users size={24} className="text-[#196ee6]" />
            <h1 className="text-xl font-bold tracking-tight">Agentes de Equipo</h1>
          </div>
          <button className="flex items-center justify-center size-10 rounded-full hover:bg-slate-100 transition-colors">
            <Settings size={20} />
          </button>
        </div>
        <div className="px-4 pb-4">
          <div className="flex items-center h-12 w-full bg-slate-100 rounded-xl px-4">
            <Search size={20} className="text-slate-500 mr-2" />
            <input className="w-full bg-transparent border-none focus:ring-0 text-base placeholder:text-slate-500" placeholder="Nombre, cargo o zona..." type="text" />
          </div>
        </div>
        <div className="flex gap-2 px-4 pb-4 overflow-x-auto no-scrollbar">
          <button className="flex h-9 shrink-0 items-center justify-center gap-2 rounded-full bg-[#196ee6] text-white px-4 text-sm font-semibold">Todos</button>
          <button className="flex h-9 shrink-0 items-center justify-center gap-2 rounded-full bg-slate-100 px-4 text-sm font-medium border border-slate-200">
            Top Ventas <ChevronRight size={16} className="rotate-90" />
          </button>
          <button className="flex h-9 shrink-0 items-center justify-center gap-2 rounded-full bg-slate-100 px-4 text-sm font-medium border border-slate-200">
            Zona <ChevronRight size={16} className="rotate-90" />
          </button>
        </div>
      </header>

      <main className="flex-1 p-4 space-y-4">
        {AGENTS.map(agent => (
          <div key={agent.id} className="flex items-center gap-4 bg-white p-4 rounded-xl border border-slate-100 shadow-sm active:scale-95 transition-transform cursor-pointer">
            <div className="relative">
              <div className="size-16 rounded-full overflow-hidden border-2 border-blue-100">
                <img src={agent.imageUrl} alt={agent.name} className="h-full w-full object-cover" />
              </div>
              {agent.status === 'online' && (
                <div className="absolute -bottom-1 -right-1 bg-green-500 size-4 rounded-full border-2 border-white"></div>
              )}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-slate-900 truncate">{agent.name}</h3>
                {agent.isTopTier && (
                  <span className="bg-blue-50 text-[#196ee6] text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">Top Tier</span>
                )}
              </div>
              <p className="text-sm text-slate-500">{agent.role}</p>
              <div className="mt-1 flex items-center gap-3">
                <div className="flex items-center gap-1 text-xs font-medium text-slate-600">
                  <Star size={12} className="text-amber-500 fill-amber-500" />
                  {agent.rating.toFixed(1)}
                </div>
                <div className="flex items-center gap-1 text-xs font-medium text-slate-600">
                  <Home size={12} className="text-[#196ee6]" />
                  {agent.sales} Vendidos
                </div>
              </div>
            </div>
            <ChevronRight size={20} className="text-slate-300" />
          </div>
        ))}
      </main>
    </div>
  );
}

function SalesScreen() {
  return (
    <div className="flex flex-col">
      <header className="sticky top-0 z-10 flex items-center bg-white/80 backdrop-blur-md p-4 pb-2 justify-between border-b border-slate-200">
        <button className="text-slate-900 flex size-10 items-center justify-center"><ArrowLeft size={24} /></button>
        <h2 className="text-slate-900 text-lg font-bold leading-tight tracking-tight flex-1 text-center">Ventas Finalizadas</h2>
        <button className="flex items-center justify-center size-10"><Search size={24} /></button>
      </header>

      <div className="flex flex-wrap gap-3 p-4">
        <div className="flex min-w-[140px] flex-1 flex-col gap-1 rounded-xl p-5 bg-white shadow-sm border border-slate-100">
          <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider">Ventas del Mes</p>
          <div className="flex items-baseline gap-2 mt-1">
            <p className="text-slate-900 text-3xl font-bold leading-tight">12</p>
            <span className="text-emerald-600 text-xs font-bold flex items-center gap-1">
              <TrendingUp size={14} /> 15%
            </span>
          </div>
        </div>
        <div className="flex min-w-[140px] flex-1 flex-col gap-1 rounded-xl p-5 bg-white shadow-sm border border-slate-100">
          <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider">Volumen Total</p>
          <div className="flex items-baseline gap-2 mt-1">
            <p className="text-slate-900 text-3xl font-bold leading-tight">€4.2M</p>
            <span className="text-emerald-600 text-xs font-bold flex items-center gap-1">
              <TrendingUp size={14} /> 8%
            </span>
          </div>
        </div>
      </div>

      <div className="px-4">
        <div className="flex border-b border-slate-200 gap-6">
          <button className="flex flex-col items-center justify-center border-b-2 border-[#196ee6] text-[#196ee6] pb-3 pt-2">
            <p className="text-sm font-bold tracking-tight">Este Mes</p>
          </button>
          <button className="flex flex-col items-center justify-center border-b-2 border-transparent text-slate-500 pb-3 pt-2">
            <p className="text-sm font-medium tracking-tight">Trimestre</p>
          </button>
          <button className="flex flex-col items-center justify-center border-b-2 border-transparent text-slate-500 pb-3 pt-2">
            <p className="text-sm font-medium tracking-tight">Año Actual</p>
          </button>
        </div>
      </div>

      <div className="flex items-center justify-between px-4 pb-2 pt-6">
        <h3 className="text-slate-900 text-lg font-bold leading-tight tracking-tight">Historial de Operaciones</h3>
        <span className="text-xs text-[#196ee6] font-bold">Ver Todo</span>
      </div>

      <div className="flex flex-col px-4 gap-3 pb-4">
        {SALES.map(sale => (
          <div key={sale.id} className="flex items-center gap-4 rounded-xl p-3 bg-white border border-slate-100 shadow-sm">
            <div className="h-16 w-16 rounded-lg bg-slate-200 overflow-hidden flex-shrink-0">
              <img src={sale.imageUrl} alt={sale.title} className="h-full w-full object-cover" />
            </div>
            <div className="flex flex-col flex-1 min-w-0">
              <div className="flex justify-between items-start">
                <p className="text-slate-900 text-sm font-bold truncate">{sale.title}</p>
                <p className="text-[#196ee6] text-sm font-bold">€{sale.price.toLocaleString()}</p>
              </div>
              <p className="text-slate-500 text-xs mt-0.5">Vendido el {sale.date}</p>
              <div className="flex items-center gap-2 mt-2">
                <div className="h-5 w-5 rounded-full bg-blue-50 flex items-center justify-center">
                  <UserCircle size={14} className="text-[#196ee6]" />
                </div>
                <p className="text-slate-700 text-xs font-medium">Agente: {sale.agent}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function CalendarScreen() {
  return (
    <div className="flex flex-col">
      <header className="sticky top-0 z-20 flex items-center bg-white/80 backdrop-blur-md p-4 pb-2 justify-between border-b border-slate-200">
        <div className="text-[#196ee6] flex size-10 items-center justify-center">
          <CalendarIcon size={24} />
        </div>
        <h2 className="text-slate-900 text-lg font-bold leading-tight tracking-tight flex-1 text-center">Gestión de Visitas</h2>
        <button className="flex items-center justify-center size-10"><Search size={24} /></button>
      </header>

      <main className="flex-1 p-4">
        <div className="bg-white rounded-xl shadow-sm p-4 border border-slate-200">
          <div className="flex items-center mb-4 justify-between">
            <button className="text-[#196ee6] p-2 hover:bg-blue-50 rounded-full transition-colors"><ChevronRight size={24} className="rotate-180" /></button>
            <p className="text-slate-900 text-base font-bold leading-tight">Octubre 2023</p>
            <button className="text-[#196ee6] p-2 hover:bg-blue-50 rounded-full transition-colors"><ChevronRight size={24} /></button>
          </div>
          <div className="grid grid-cols-7 mb-2">
            {['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'].map(day => (
              <p key={day} className="text-slate-400 text-[11px] font-bold uppercase text-center py-2">{day}</p>
            ))}
            {Array.from({ length: 31 }, (_, i) => i + 1).map(day => (
              <button key={day} className={cn(
                "h-10 text-sm flex items-center justify-center relative",
                day === 24 ? "text-white font-bold" : "text-slate-900"
              )}>
                {day === 24 ? (
                  <div className="flex size-9 items-center justify-center rounded-full bg-[#196ee6] shadow-md">{day}</div>
                ) : (
                  <>
                    {day}
                    {[1, 3, 8, 12, 16, 20, 27].includes(day) && (
                      <span className="absolute bottom-1.5 size-1 bg-[#196ee6] rounded-full"></span>
                    )}
                  </>
                )}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6">
          <div className="pb-4 flex items-center justify-between">
            <h3 className="text-slate-900 text-lg font-bold leading-tight">Citas para hoy</h3>
            <span className="text-sm font-medium text-[#196ee6] bg-blue-50 px-3 py-1 rounded-full">3 Programadas</span>
          </div>
          <div className="space-y-3">
            {APPOINTMENTS.map(app => (
              <div key={app.id} className="flex items-center gap-4 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                <div className="flex flex-col items-center justify-center bg-blue-50 rounded-lg p-2 min-w-[64px]">
                  <p className="text-[#196ee6] text-sm font-bold">{app.time}</p>
                  <p className="text-blue-400 text-[10px] uppercase font-bold">{app.period}</p>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-slate-900 text-base font-semibold truncate">{app.title}</p>
                  <div className="flex items-center gap-1 mt-0.5">
                    <UserCircle size={12} className="text-slate-400" />
                    <p className="text-slate-500 text-xs truncate">{app.agent} • {app.client}</p>
                  </div>
                </div>
                <ChevronRight size={20} className="text-slate-400" />
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
