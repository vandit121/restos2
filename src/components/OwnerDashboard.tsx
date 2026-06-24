import { useState, useEffect } from 'react';
import { Order, RestaurantTable, MenuItem, OrderStatus } from '../types';
import { INITIAL_MENU_ITEMS } from '../data';
import { 
  AreaChart, 
  Area, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { 
  DollarSign, 
  ShoppingBag, 
  TrendingUp, 
  Users, 
  Clock, 
  Percent, 
  MessageSquare,
  ChevronRight,
  FileText,
  CreditCard,
  CheckCircle,
  HelpCircle,
  AlertCircle
} from 'lucide-react';

interface OwnerDashboardProps {
  orders: Order[];
  tables: RestaurantTable[];
  onUpdateTableStatus: (tableId: number, status: RestaurantTable['status']) => void;
  onUpdateOrderStatus: (orderId: string, status: OrderStatus) => void;
  onTriggerNotifyDelay: (orderId: string) => void;
  onSettleBill: (tableNumber: number, paymentMethod: 'UPI' | 'Cash' | 'Card' | 'Split', splitDetails?: { cash: number; upi: number }) => void;
}

export default function OwnerDashboard({
  orders,
  tables,
  onUpdateTableStatus,
  onUpdateOrderStatus,
  onTriggerNotifyDelay,
  onSettleBill
}: OwnerDashboardProps) {
  const [selectedTableId, setSelectedTableId] = useState<number | null>(12); // Default to Table 12
  const [activeTab, setActiveTab] = useState<'overview' | 'tables' | 'pos' | 'kanban'>('overview');
  
  // Payment Modal State
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'UPI' | 'Cash' | 'Card' | 'Split'>('UPI');
  const [splitCash, setSplitCash] = useState(500);
  const [splitUpi, setSplitUpi] = useState(466);

  // Seed metrics base + running additions
  const cancelledOrdersCount = orders.filter(o => o.status === 'cancelled').length + 3;
  const completedOrders = orders.filter(o => o.status === 'served' || o.items.some(i => i.status === 'served'));
  
  // Running calculation of metrics
  const paidOrders = orders.filter(o => o.items.length > 0 && o.status === 'served');
  const runningSessionRevenue = orders.reduce((sum, o) => {
    // only count orders that have been served/completed (simulated paid)
    if (o.status === 'served') return sum + o.grandTotal;
    return sum;
  }, 0);

  const todayRevenue = 48750 + runningSessionRevenue;
  const ordersTodayCount = 128 + paidOrders.length;
  const avgOrderValue = Math.round(todayRevenue / ordersTodayCount);
  const activeTablesCount = tables.filter(t => t.status !== 'free').length;

  const selectedTable = tables.find(t => t.id === selectedTableId);
  
  // Gather active orders for selected table
  const selectedTableOrders = orders.filter(
    o => o.tableNumber === selectedTableId && o.status !== 'cancelled'
  );

  const tableSubtotal = selectedTableOrders.reduce((sum, o) => sum + o.subtotal, 0);
  const tableGst = selectedTableOrders.reduce((sum, o) => sum + o.gst, 0);
  const tableGrandTotal = selectedTableOrders.reduce((sum, o) => sum + o.grandTotal, 0);

  // Group items by category / calculate popularity
  const getPopularItems = () => {
    const defaultPopular = [
      { name: 'Chicken Ramen', count: 184 },
      { name: 'California Roll', count: 142 },
      { name: 'Veg Gyoza', count: 125 },
      { name: 'Chocolate Mochi', count: 98 },
      { name: 'Tempura Prawns', count: 85 }
    ];
    return defaultPopular;
  };

  // Recharts Data
  const revenueChartData = [
    { hour: '11 AM', revenue: 4500 },
    { hour: '12 PM', revenue: 12400 },
    { hour: '1 PM', revenue: 16800 },
    { hour: '2 PM', revenue: 9200 },
    { hour: '5 PM', revenue: 3100 },
    { hour: '6 PM', revenue: 8500 },
    { hour: '7 PM', revenue: 21400 },
    { hour: '8 PM', revenue: 24800 + runningSessionRevenue },
    { hour: '9 PM', revenue: 15600 },
    { hour: '10 PM', revenue: 5200 }
  ];

  const popularItemsData = getPopularItems();

  const getTableColorClass = (status: RestaurantTable['status']) => {
    switch (status) {
      case 'free': return 'bg-[#34C759] border-[#34C759]/20 hover:bg-[#34C759]/90';
      case 'occupied': return 'bg-[#FF5A5F] border-[#FF5A5F]/20 hover:bg-[#FF5A5F]/90';
      case 'bill_requested': return 'bg-[#FFC857] text-[#101828] border-[#FFC857]/20 hover:bg-[#FFC857]/90';
      case 'reserved': return 'bg-[#0B5CCB] border-[#0B5CCB]/20 hover:bg-[#0B5CCB]/90';
      case 'cleaning': return 'bg-[#101828] border-white/10 hover:bg-[#101828]/90';
      default: return 'bg-[#34C759]';
    }
  };

  // Settle payment action
  const handlePayBill = () => {
    if (selectedTableId) {
      onSettleBill(
        selectedTableId, 
        paymentMethod, 
        paymentMethod === 'Split' ? { cash: splitCash, upi: splitUpi } : undefined
      );
      setShowPaymentModal(false);
    }
  };

  useEffect(() => {
    // Keep split value matching the total
    if (paymentMethod === 'Split') {
      const splitValue = Math.round(tableGrandTotal / 2);
      setSplitCash(splitValue);
      setSplitUpi(tableGrandTotal - splitValue);
    }
  }, [paymentMethod, tableGrandTotal]);

  return (
    <div className="w-full bg-[#FAF8F3] p-6 rounded-[36px] border border-[#101828]/10 flex flex-col font-sans select-none overflow-hidden relative shadow-sm">
      
      {/* Sub-Header Navigation */}
      <div className="flex justify-between items-center border-b border-[#101828]/10 pb-4 mb-5 flex-wrap gap-4">
        <div>
          <h3 className="font-extrabold text-xl text-[#101828] tracking-tight uppercase">Owner Command Desk</h3>
          <p className="text-xs text-gray-500">Real-time SaaS dashboard for RestOS operations.</p>
        </div>
        
        {/* Navigation Buttons */}
        <div className="flex gap-1.5 bg-[#101828]/5 p-1 rounded-2xl">
          {[
            { id: 'overview', label: 'Dashboard' },
            { id: 'tables', label: 'Tables Map' },
            { id: 'kanban', label: 'Kanban Flow' },
            { id: 'pos', label: 'POS Billing' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-[#101828] text-white shadow-sm'
                  : 'text-gray-600 hover:text-[#101828]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* RENDER VIEW 1: OVERVIEW */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          
          {/* KPI Widgets */}
          <div className="grid grid-cols-2 lg:grid-cols-6 gap-4">
            
            {/* Revenue */}
            <div className="bg-white border border-[#101828]/10 rounded-2xl p-4 shadow-sm flex flex-col justify-between">
              <span className="text-[10px] uppercase tracking-wider text-gray-400 font-extrabold">Today's Revenue</span>
              <h4 className="font-mono text-lg font-black text-[#101828] mt-2">₹{todayRevenue.toLocaleString()}</h4>
              <span className="text-[9px] text-[#34C759] font-bold mt-1 block flex items-center gap-0.5">
                <TrendingUp size={10} /> +12.4%
              </span>
            </div>

            {/* Orders */}
            <div className="bg-white border border-[#101828]/10 rounded-2xl p-4 shadow-sm flex flex-col justify-between">
              <span className="text-[10px] uppercase tracking-wider text-gray-400 font-extrabold">Orders Today</span>
              <h4 className="font-mono text-lg font-black text-[#101828] mt-2">{ordersTodayCount}</h4>
              <span className="text-[9px] text-[#34C759] font-bold mt-1 block">Live ordering active</span>
            </div>

            {/* AOV */}
            <div className="bg-white border border-[#101828]/10 rounded-2xl p-4 shadow-sm flex flex-col justify-between">
              <span className="text-[10px] uppercase tracking-wider text-gray-400 font-extrabold">Avg Order Value</span>
              <h4 className="font-mono text-lg font-black text-[#101828] mt-2">₹{avgOrderValue}</h4>
              <span className="text-[9px] text-[#0B5CCB] font-bold mt-1 block">Stripe calculated</span>
            </div>

            {/* Active Tables */}
            <div className="bg-white border border-[#101828]/10 rounded-2xl p-4 shadow-sm flex flex-col justify-between">
              <span className="text-[10px] uppercase tracking-wider text-gray-400 font-extrabold">Active Tables</span>
              <h4 className="font-mono text-lg font-black text-[#101828] mt-2">{activeTablesCount} / 24</h4>
              <span className="text-[9px] text-red-500 font-bold mt-1 block">{tables.filter(t => t.status === 'occupied').length} dining</span>
            </div>

            {/* Cancelled */}
            <div className="bg-white border border-[#101828]/10 rounded-2xl p-4 shadow-sm flex flex-col justify-between">
              <span className="text-[10px] uppercase tracking-wider text-gray-400 font-extrabold">Cancelled Orders</span>
              <h4 className="font-mono text-lg font-black text-red-500 mt-2">{cancelledOrdersCount}</h4>
              <span className="text-[9px] text-gray-400 mt-1 block">Unavailable ingredients</span>
            </div>

            {/* Prep Time */}
            <div className="bg-white border border-[#101828]/10 rounded-2xl p-4 shadow-sm flex flex-col justify-between">
              <span className="text-[10px] uppercase tracking-wider text-gray-400 font-extrabold">Avg Prep Time</span>
              <h4 className="font-mono text-lg font-black text-[#101828] mt-2">14 min</h4>
              <span className="text-[9px] text-[#34C759] font-bold mt-1 block">Fast dispatch</span>
            </div>
          </div>

          {/* Charts Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* Peak Hours Area Chart */}
            <div className="bg-white border border-[#101828]/10 p-5 rounded-3xl shadow-sm space-y-3">
              <div>
                <h5 className="font-extrabold text-sm text-[#101828]">Peak Hours & Sales Distribution</h5>
                <p className="text-[10px] text-gray-400">Hourly business revenue split.</p>
              </div>
              <div className="h-44 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={revenueChartData} margin={{ top: 5, right: 5, left: -25, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#0B5CCB" stopOpacity={0.25} />
                        <stop offset="95%" stopColor="#0B5CCB" stopOpacity={0.0} />
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="hour" stroke="#94a3b8" fontSize={9} tickLine={false} />
                    <YAxis stroke="#94a3b8" fontSize={9} tickLine={false} />
                    <Tooltip contentStyle={{ fontSize: 10, borderRadius: 12, backgroundColor: '#101828', color: '#fff', border: 'none' }} />
                    <Area type="monotone" dataKey="revenue" stroke="#0B5CCB" strokeWidth={2.5} fillOpacity={1} fill="url(#colorSales)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Popular Items Chart */}
            <div className="bg-white border border-[#101828]/10 p-5 rounded-3xl shadow-sm space-y-3">
              <div className="flex justify-between items-center">
                <div>
                  <h5 className="font-extrabold text-sm text-[#101828]">Popular Dishes (QR orders)</h5>
                  <p className="text-[10px] text-gray-400">Total processed item counts.</p>
                </div>
                <span className="text-[9px] bg-[#FAF8F3] border font-bold px-2 py-0.5 rounded-full text-gray-500">
                  QR Adoption: 82%
                </span>
              </div>

              <div className="h-44 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={popularItemsData} margin={{ top: 5, right: 5, left: -25, bottom: 0 }}>
                    <XAxis dataKey="name" stroke="#94a3b8" fontSize={9} tickLine={false} />
                    <YAxis stroke="#94a3b8" fontSize={9} tickLine={false} />
                    <Tooltip contentStyle={{ fontSize: 10, borderRadius: 12, backgroundColor: '#101828', color: '#fff', border: 'none' }} />
                    <Bar dataKey="count" fill="#101828" radius={[6, 6, 0, 0]} maxBarSize={28} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Quick Table States Mini Panel */}
          <div className="bg-white border border-[#101828]/10 p-4 rounded-3xl shadow-sm">
            <h5 className="font-extrabold text-xs text-[#101828] mb-3 uppercase tracking-wider">Atrium Snapshot</h5>
            <div className="flex flex-wrap gap-4 text-xs font-bold justify-around">
              <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-[#34C759]"></span> Free ({tables.filter(t=>t.status==='free').length})</div>
              <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-[#FF5A5F]"></span> Occupied ({tables.filter(t=>t.status==='occupied').length})</div>
              <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-[#FFC857]"></span> Bill Requested ({tables.filter(t=>t.status==='bill_requested').length})</div>
              <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-[#0B5CCB]"></span> Reserved ({tables.filter(t=>t.status==='reserved').length})</div>
              <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-[#101828]"></span> Cleaning ({tables.filter(t=>t.status==='cleaning').length})</div>
            </div>
          </div>
        </div>
      )}

      {/* RENDER VIEW 2: TABLES MAP */}
      {activeTab === 'tables' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* 24 Tables Layout Grid (lg:col-span-8) */}
          <div className="lg:col-span-8 bg-white border border-[#101828]/10 p-5 rounded-3xl shadow-sm space-y-4">
            <div>
              <h5 className="font-extrabold text-sm text-[#101828]">Kyoto Atrium Table Grid</h5>
              <p className="text-[10px] text-gray-400">Select any card to review active dining session data.</p>
            </div>

            <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-3">
              {tables.map(table => {
                const isSelected = selectedTableId === table.id;
                const tableOrdersActive = orders.filter(o => o.tableNumber === table.id && o.status !== 'cancelled' && o.status !== 'served');
                const cost = tableOrdersActive.reduce((s, o) => s + o.grandTotal, 0);

                return (
                  <button
                    key={table.id}
                    onClick={() => setSelectedTableId(table.id)}
                    className={`relative p-3 rounded-2xl border text-left cursor-pointer transition select-none flex flex-col justify-between aspect-square ${
                      isSelected 
                        ? 'border-[#0B5CCB] ring-2 ring-[#0B5CCB] bg-[#0B5CCB]/5' 
                        : 'border-[#101828]/15 bg-white hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex justify-between items-start w-full">
                      <span className="font-extrabold text-xs text-[#101828]">T{table.id}</span>
                      <span className={`w-2.5 h-2.5 rounded-full ${getTableColorClass(table.status).split(' ')[0]}`}></span>
                    </div>

                    <div className="mt-auto space-y-1">
                      <p className="text-[9px] text-gray-400 uppercase font-bold">{table.status.replace('_', ' ')}</p>
                      {cost > 0 && (
                        <p className="font-mono text-[10px] font-black text-[#0B5CCB]">₹{cost}</p>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Seating Management Panel (lg:col-span-4) */}
          <div className="lg:col-span-4 bg-white border border-[#101828]/10 p-5 rounded-3xl shadow-sm flex flex-col justify-between">
            {selectedTable ? (
              <div className="space-y-4">
                <div>
                  <h5 className="font-extrabold text-sm text-[#101828]">{selectedTable.name} Panel</h5>
                  <p className="text-[10px] text-gray-400">Current table status is: <span className="font-bold text-[#101828] uppercase">{selectedTable.status}</span></p>
                </div>

                <div className="bg-[#FAF8F3] p-3.5 rounded-2xl border space-y-2 text-xs">
                  <p className="font-bold border-b pb-1">Session Summary</p>
                  
                  {selectedTableOrders.length === 0 ? (
                    <p className="text-gray-400 italic text-[11px] py-2 text-center">No active orders placed yet.</p>
                  ) : (
                    <div className="space-y-2 max-h-[140px] overflow-y-auto pr-1">
                      {selectedTableOrders.map((o, oidx) => (
                        <div key={o.id} className="border-b last:border-none pb-1.5">
                          <div className="flex justify-between font-bold text-[#0B5CCB] text-[11px]">
                            <span>Order {o.id}</span>
                            <span className="uppercase">{o.status}</span>
                          </div>
                          <ul className="text-[10px] text-gray-600 pl-1.5 list-disc mt-0.5">
                            {o.items.map((i, iidx) => (
                              <li key={iidx} className="truncate">
                                {i.quantity}x {i.menuItem.name} <span className="text-[9px] text-gray-400">({i.variant})</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  )}
                  
                  {tableGrandTotal > 0 && (
                    <div className="pt-1.5 flex justify-between font-extrabold text-[#101828] border-t border-dashed">
                      <span>Total Current Bill</span>
                      <span>₹{tableGrandTotal}</span>
                    </div>
                  )}
                </div>

                {/* State Operations Toggles */}
                <div className="space-y-2">
                  <p className="text-[10px] font-extrabold text-gray-400 uppercase tracking-wider">Change Status</p>
                  <div className="grid grid-cols-2 gap-1.5">
                    {[
                      { st: 'free', label: '🟢 Free' },
                      { st: 'occupied', label: '🔴 Occupied' },
                      { st: 'bill_requested', label: '🟡 Bill Req' },
                      { st: 'reserved', label: '🔵 Reserve' },
                      { st: 'cleaning', label: '⚫ Clean' }
                    ].map(act => (
                      <button
                        key={act.st}
                        onClick={() => onUpdateTableStatus(selectedTable.id, act.st as any)}
                        className={`text-[10px] font-bold py-1.5 rounded-xl border transition cursor-pointer ${
                          selectedTable.status === act.st
                            ? 'bg-[#101828] text-white border-[#101828]'
                            : 'bg-[#FAF8F3] border-gray-200 text-gray-700 hover:bg-gray-50'
                        }`}
                      >
                        {act.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* POS / Checkout Actions */}
                <div className="pt-4 border-t space-y-2">
                  {selectedTable.status === 'bill_requested' ? (
                    <button
                      onClick={() => setActiveTab('pos')}
                      className="w-full bg-[#FFC857] hover:opacity-90 text-[#101828] font-bold text-xs py-3 rounded-2xl transition cursor-pointer text-center shadow-sm"
                    >
                      💳 Open Invoice & Checkout
                    </button>
                  ) : (
                    <div className="flex gap-2">
                      <button 
                        onClick={() => onUpdateTableStatus(selectedTable.id, 'free')}
                        disabled={selectedTable.status === 'free'}
                        className="flex-1 bg-gray-100 hover:bg-gray-200 disabled:opacity-50 text-gray-700 font-bold text-xs py-2.5 rounded-xl transition cursor-pointer"
                      >
                        Clear Table
                      </button>
                      <button
                        onClick={() => alert("Merge Table logic: Select another table to link bills.")}
                        className="bg-gray-150 hover:bg-gray-200 text-[#101828] border font-bold text-xs px-3 rounded-xl transition cursor-pointer"
                      >
                        Merge
                      </button>
                    </div>
                  )}
                </div>

              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-gray-400 text-xs italic py-20">
                Select a table card to start controls.
              </div>
            )}
          </div>

        </div>
      )}

      {/* RENDER VIEW 3: KANBAN FLOW */}
      {activeTab === 'kanban' && (
        <div className="space-y-4">
          <div>
            <h5 className="font-extrabold text-sm text-[#101828]">Live Kanban Order Stream</h5>
            <p className="text-[10px] text-gray-400">Track and dispatch ticket flows visually.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-6 gap-3">
            {/* Columns: New, Accepted, Preparing, Ready, Served, Cancelled */}
            {(['pending', 'preparing', 'ready', 'served', 'cancelled'] as const).map(status => {
              const colOrders = orders.filter(o => {
                if (status === 'preparing') return o.status === 'preparing';
                return o.status === status;
              });

              let title = 'New';
              let badgeColor = 'bg-gray-100 text-gray-800';
              if (status === 'preparing') { title = 'Preparing'; badgeColor = 'bg-amber-100 text-amber-800'; }
              else if (status === 'ready') { title = 'Ready'; badgeColor = 'bg-green-100 text-green-800'; }
              else if (status === 'served') { title = 'Served'; badgeColor = 'bg-blue-100 text-blue-800'; }
              else if (status === 'cancelled') { title = 'Cancelled'; badgeColor = 'bg-red-100 text-red-800'; }

              return (
                <div key={status} className="bg-white border border-[#101828]/10 p-3 rounded-2xl space-y-3 min-h-[300px] flex flex-col">
                  <div className="flex justify-between items-center border-b pb-1.5">
                    <span className="font-extrabold text-xs text-[#101828] uppercase tracking-wider">{title}</span>
                    <span className={`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded-full ${badgeColor}`}>
                      {colOrders.length}
                    </span>
                  </div>

                  <div className="flex-1 overflow-y-auto space-y-2 max-h-[320px] scrollbar-none">
                    {colOrders.map(order => (
                      <div key={order.id} className="bg-[#FAF8F3] border rounded-xl p-2.5 text-xs space-y-2 hover:border-[#0B5CCB] transition">
                        <div className="flex justify-between font-bold">
                          <span>Table {order.tableNumber}</span>
                          <span className="font-mono text-[9px] text-gray-400">{order.id}</span>
                        </div>
                        <div className="text-[10px] text-gray-500 max-h-12 overflow-y-auto">
                          {order.items.map((i, idx) => (
                            <div key={idx} className="truncate">{i.quantity}x {i.menuItem.name}</div>
                          ))}
                        </div>

                        {/* Kanban Actions */}
                        <div className="pt-1.5 border-t border-dashed flex justify-between gap-1">
                          {status === 'pending' && (
                            <button
                              onClick={() => onUpdateOrderStatus(order.id, 'preparing')}
                              className="text-[9px] bg-[#101828] text-white py-1 px-2 rounded-lg font-bold w-full"
                            >
                              Accept
                            </button>
                          )}
                          {status === 'preparing' && (
                            <button
                              onClick={() => onUpdateOrderStatus(order.id, 'ready')}
                              className="text-[9px] bg-[#0B5CCB] text-white py-1 px-2 rounded-lg font-bold w-full"
                            >
                              Mark Ready
                            </button>
                          )}
                          {status === 'ready' && (
                            <button
                              onClick={() => onUpdateOrderStatus(order.id, 'served')}
                              className="text-[9px] bg-[#34C759] text-white py-1 px-2 rounded-lg font-bold w-full"
                            >
                              Mark Served
                            </button>
                          )}
                          
                          {/* Notify Delay Button (Available for Pending/Preparing) */}
                          {(status === 'pending' || status === 'preparing') && (
                            <button
                              onClick={() => onTriggerNotifyDelay(order.id)}
                              className="text-[9px] bg-[#FFC857] text-[#101828] py-1 px-2 rounded-lg font-bold"
                              title="Notify Guest of Delay"
                            >
                              Delay
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* RENDER VIEW 4: POS BILLING */}
      {activeTab === 'pos' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Invoice Display (lg:col-span-8) */}
          <div className="lg:col-span-8 bg-white border border-[#101828]/10 p-6 rounded-3xl shadow-sm space-y-5 flex flex-col justify-between">
            <div className="space-y-4">
              
              {/* Invoice Header */}
              <div className="flex justify-between items-start border-b pb-4">
                <div>
                  <h4 className="font-extrabold text-base text-[#101828]">INVOICE</h4>
                  <p className="text-[10px] text-gray-500 font-mono">INV-20260624-001</p>
                </div>
                <div className="text-right">
                  <p className="text-xs font-bold text-[#101828]">Table {selectedTableId || 'N/A'}</p>
                  <p className="text-[10px] text-gray-400 font-medium">Session: Active</p>
                </div>
              </div>

              {/* Items Table */}
              <div className="space-y-2">
                <div className="grid grid-cols-12 text-[10px] uppercase font-bold text-gray-400 border-b pb-1.5">
                  <span className="col-span-5">Item Description</span>
                  <span className="col-span-3 text-center">HSN</span>
                  <span className="col-span-2 text-center">Qty</span>
                  <span className="col-span-2 text-right">Price</span>
                </div>

                <div className="space-y-3 max-h-[160px] overflow-y-auto pr-1">
                  {selectedTableOrders.length === 0 ? (
                    <div className="text-center py-10 text-xs italic text-gray-400">
                      No active items to bill for selected table.
                    </div>
                  ) : (
                    selectedTableOrders.flatMap(o => o.items).map((item, idx) => {
                      const addOnsTotal = item.addOns.reduce((sum, a) => sum + a.price, 0);
                      let variantMultiplier = 1;
                      if (item.variant === 'Small') variantMultiplier = 0.85;
                      if (item.variant === 'Large') variantMultiplier = 1.25;
                      const itemBase = Math.round(item.menuItem.price * variantMultiplier);
                      const finalItemPrice = itemBase + addOnsTotal;

                      return (
                        <div key={idx} className="grid grid-cols-12 text-xs font-semibold text-[#101828] items-center">
                          <div className="col-span-5">
                            <p>{item.menuItem.name}</p>
                            <span className="text-[9px] text-gray-400 block font-normal uppercase">{item.variant} • Spice: {item.spiceLevel}</span>
                          </div>
                          <span className="col-span-3 text-center font-mono text-[10px] text-gray-400">HSN 21069099</span>
                          <span className="col-span-2 text-center font-mono">{item.quantity}</span>
                          <span className="col-span-2 text-right font-mono">₹{finalItemPrice * item.quantity}</span>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>

              {/* Math Summary */}
              {tableGrandTotal > 0 && (
                <div className="border-t border-dashed pt-4 space-y-1.5 text-xs font-bold text-[#101828] max-w-xs ml-auto">
                  <div className="flex justify-between font-normal text-gray-500">
                    <span>Subtotal</span>
                    <span>₹{tableSubtotal}</span>
                  </div>
                  <div className="flex justify-between font-normal text-gray-500">
                    <span>GST (5%)</span>
                    <span>₹{tableGst}</span>
                  </div>
                  <div className="flex justify-between font-normal text-gray-500">
                    <span>Round Off</span>
                    <span>₹0</span>
                  </div>
                  <div className="border-t pt-1.5 flex justify-between text-sm font-black text-[#101828]">
                    <span>Payable Amount</span>
                    <span className="text-[#0B5CCB] text-base">₹{tableGrandTotal}</span>
                  </div>
                </div>
              )}
            </div>

            {/* Invoicing CTA */}
            {tableGrandTotal > 0 && (
              <button
                onClick={() => setShowPaymentModal(true)}
                className="w-full bg-[#101828] text-white font-bold text-xs py-3.5 rounded-2xl shadow-md transition cursor-pointer text-center"
              >
                Proceed to Payment (₹{tableGrandTotal})
              </button>
            )}
          </div>

          {/* Quick billing selectors / Table focus */}
          <div className="lg:col-span-4 bg-white border border-[#101828]/10 p-5 rounded-3xl shadow-sm space-y-4">
            <div>
              <h5 className="font-extrabold text-sm text-[#101828]">POS Terminal Focus</h5>
              <p className="text-[10px] text-gray-400">Focus cashier view on billing tables.</p>
            </div>
            
            <div className="space-y-2">
              {tables.filter(t => t.status === 'bill_requested' || t.status === 'occupied').map(t => {
                const tableOrdersActive = orders.filter(o => o.tableNumber === t.id && o.status !== 'cancelled');
                const tcost = tableOrdersActive.reduce((s, o) => s + o.grandTotal, 0);

                return (
                  <div 
                    key={t.id}
                    onClick={() => setSelectedTableId(t.id)}
                    className={`flex justify-between items-center p-3 rounded-2xl border cursor-pointer transition ${
                      selectedTableId === t.id
                        ? 'border-[#0B5CCB] bg-[#0B5CCB]/5'
                        : 'border-[#101828]/10 bg-gray-50 hover:bg-gray-100'
                    }`}
                  >
                    <div>
                      <p className="font-extrabold text-xs text-[#101828]">Table {t.id}</p>
                      <span className={`text-[9px] font-bold uppercase tracking-wider ${
                        t.status === 'bill_requested' ? 'text-[#FFC857]' : 'text-red-500'
                      }`}>{t.status.replace('_', ' ')}</span>
                    </div>
                    <span className="font-mono text-xs font-black text-[#0B5CCB]">₹{tcost}</span>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      )}

      {/* PAYMENT OPTION MODAL */}
      {showPaymentModal && (
        <div className="absolute inset-0 bg-black/60 flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-[#FAF8F3] border border-[#101828]/10 p-6 rounded-[36px] max-w-sm w-full space-y-4 shadow-2xl">
            <div className="flex justify-between items-center pb-2 border-b">
              <h4 className="font-extrabold text-sm text-[#101828] uppercase tracking-wider">Select Payment Method</h4>
              <button 
                onClick={() => setShowPaymentModal(false)}
                className="bg-gray-100 hover:bg-gray-200 text-gray-600 p-1.5 rounded-full transition"
              >
                <X size={15} />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {(['UPI', 'Cash', 'Card', 'Split'] as const).map(method => (
                <button
                  key={method}
                  onClick={() => setPaymentMethod(method)}
                  className={`py-3 rounded-2xl text-xs font-bold border transition cursor-pointer ${
                    paymentMethod === method
                      ? 'bg-[#101828] text-white border-[#101828]'
                      : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  {method}
                </button>
              ))}
            </div>

            {/* Split billing sub-form */}
            {paymentMethod === 'Split' && (
              <div className="bg-white border border-[#101828]/10 p-4 rounded-3xl space-y-2 text-xs">
                <p className="font-bold border-b pb-1">Split Details</p>
                <div className="flex justify-between items-center">
                  <span className="text-gray-500">Cash Amount</span>
                  <input
                    type="number"
                    value={splitCash}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      setSplitCash(val);
                      setSplitUpi(Math.max(0, tableGrandTotal - val));
                    }}
                    className="w-20 bg-gray-50 border border-gray-200 rounded-lg p-1 font-mono text-right"
                  />
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-500">UPI Amount</span>
                  <input
                    type="number"
                    value={splitUpi}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      setSplitUpi(val);
                      setSplitCash(Math.max(0, tableGrandTotal - val));
                    }}
                    className="w-20 bg-gray-50 border border-gray-200 rounded-lg p-1 font-mono text-right"
                  />
                </div>
                <p className="text-[10px] text-gray-400 font-medium">Total: ₹{splitCash + splitUpi} / ₹{tableGrandTotal}</p>
              </div>
            )}

            {/* Pay CTA */}
            <button
              onClick={handlePayBill}
              className="w-full bg-[#34C759] hover:opacity-90 text-white font-bold text-xs py-3.5 rounded-2xl shadow-md transition cursor-pointer"
            >
              Confirm Settle (Paid)
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
