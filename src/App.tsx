import { useState, useEffect } from 'react';
import { Order, OrderStatus, RestaurantTable, CartItem, OrderItem } from './types';
import { INITIAL_TABLES, INITIAL_MENU_ITEMS } from './data';
import CherryBlossomCanvas from './components/CherryBlossomCanvas';
import LandingPage from './components/LandingPage';
import CustomerMenuView from './components/CustomerMenuView';
import KitchenDisplaySystem from './components/KitchenDisplaySystem';
import OwnerDashboard from './components/OwnerDashboard';
import AboutUsPage from './components/AboutUsPage';
import { 
  Sprout, 
  Smartphone, 
  UtensilsCrossed, 
  BarChart3, 
  BookOpen, 
  HelpCircle,
  X,
  Zap,
  Activity,
  Columns
} from 'lucide-react';

export default function App() {
  const [currentTab, setCurrentTab] = useState<'landing' | 'demo' | 'about'>('landing');
  const [demoLayoutMode, setDemoLayoutMode] = useState<'arena' | 'tabs'>('arena');
  const [demoSubView, setDemoSubView] = useState<'menu' | 'kitchen' | 'owner'>('menu');
  
  const [orders, setOrders] = useState<Order[]>([]);
  const [tables, setTables] = useState<RestaurantTable[]>([]);
  const [notifications, setNotifications] = useState<{ id: string; message: string; type: 'info' | 'success' | 'alert' }[]>([]);
  
  // Real-time communication state between Owner Desk -> Guest Menu
  const [tableDelayMessages, setTableDelayMessages] = useState<{ [tableNumber: number]: string | null }>({});
  const [tableCancelMessages, setTableCancelMessages] = useState<{ [tableNumber: number]: string | null }>({});

  const [showTesterGuide, setShowTesterGuide] = useState<boolean>(true);

  // Helper to add toast notifications
  const addNotification = (message: string, type: 'info' | 'success' | 'alert' = 'info') => {
    const id = Math.random().toString(36).substring(2, 9);
    setNotifications(prev => [...prev, { id, message, type }]);
    
    // Auto remove toast
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== id));
    }, 4500);
  };

  // Seed data initialization
  useEffect(() => {
    setTables(INITIAL_TABLES);

    // Seed orders for high fidelity simulation
    const seedOrders: Order[] = [
      {
        id: 'ORD-0042',
        tableNumber: 12,
        status: 'pending',
        createdAt: new Date(Date.now() - 205000).toISOString(), // 3m 25s ago
        items: [
          {
            id: 'item1',
            menuItem: INITIAL_MENU_ITEMS.find(m => m.id === 's1')!, // Veg Gyoza
            quantity: 2,
            variant: 'Regular',
            spiceLevel: 'Mild',
            addOns: [],
            round: 1,
            status: 'pending'
          },
          {
            id: 'item2',
            menuItem: INITIAL_MENU_ITEMS.find(m => m.id === 'r2')!, // Spicy Chicken Ramen
            quantity: 1,
            variant: 'Regular',
            spiceLevel: 'Hot',
            addOns: [{ name: 'Extra Egg', price: 40 }],
            note: 'Less Salt',
            round: 1,
            status: 'pending'
          }
        ],
        subtotal: 920,
        gst: 46,
        grandTotal: 966,
        tableStatus: 'occupied'
      },
      {
        id: 'ORD-0038',
        tableNumber: 4,
        status: 'preparing',
        createdAt: new Date(Date.now() - 852000).toISOString(), // 14m 12s ago
        items: [
          {
            id: 'item3',
            menuItem: INITIAL_MENU_ITEMS.find(m => m.id === 'r3')!, // Tonkotsu Ramen
            quantity: 1,
            variant: 'Regular',
            spiceLevel: 'Medium',
            addOns: [],
            round: 1,
            status: 'preparing'
          },
          {
            id: 'item4',
            menuItem: INITIAL_MENU_ITEMS.find(m => m.id === 's3')!, // Tempura Prawns
            quantity: 2,
            variant: 'Regular',
            spiceLevel: 'None',
            addOns: [],
            round: 1,
            status: 'preparing'
          }
        ],
        subtotal: 1460,
        gst: 73,
        grandTotal: 1533,
        tableStatus: 'occupied'
      },
      {
        id: 'ORD-0032',
        tableNumber: 7,
        status: 'preparing',
        createdAt: new Date(Date.now() - 1395000).toISOString(), // 23m 15s ago
        items: [
          {
            id: 'item5',
            menuItem: INITIAL_MENU_ITEMS.find(m => m.id === 'r2')!, // Spicy Chicken Ramen
            quantity: 2,
            variant: 'Regular',
            spiceLevel: 'Hot',
            addOns: [],
            round: 1,
            status: 'preparing'
          }
        ],
        subtotal: 960,
        gst: 48,
        grandTotal: 1008,
        tableStatus: 'occupied'
      },
      {
        id: 'ORD-0031',
        tableNumber: 9,
        status: 'ready',
        createdAt: new Date(Date.now() - 480000).toISOString(), // 8m ago
        items: [
          {
            id: 'item6',
            menuItem: INITIAL_MENU_ITEMS.find(m => m.id === 'su1')!, // California Roll
            quantity: 1,
            variant: 'Regular',
            spiceLevel: 'None',
            addOns: [],
            round: 1,
            status: 'ready'
          },
          {
            id: 'item7',
            menuItem: INITIAL_MENU_ITEMS.find(m => m.id === 'su2')!, // Avocado Maki
            quantity: 1,
            variant: 'Regular',
            spiceLevel: 'None',
            addOns: [],
            round: 1,
            status: 'ready'
          }
        ],
        subtotal: 770,
        gst: 38,
        grandTotal: 808,
        tableStatus: 'occupied'
      }
    ];

    setOrders(seedOrders);

    // Sync seed tables states
    setTables(prev => 
      prev.map(t => {
        if (t.id === 12) return { ...t, status: 'occupied', currentOrderId: 'ORD-0042' };
        if (t.id === 4) return { ...t, status: 'occupied', currentOrderId: 'ORD-0038' };
        if (t.id === 7) return { ...t, status: 'occupied', currentOrderId: 'ORD-0032' };
        if (t.id === 9) return { ...t, status: 'occupied', currentOrderId: 'ORD-0031' };
        return t;
      })
    );
  }, []);

  // Flow 1: Place order from Guest phone
  const handlePlaceOrder = (cartItems: CartItem[], tableNum: number) => {
    // Check if table already has an active order
    const existingOrderIndex = orders.findIndex(o => o.tableNumber === tableNum && o.status !== 'served' && o.status !== 'cancelled');

    if (existingOrderIndex > -1) {
      // MULTI-ROUND ORDERING: Append to existing order as Round 2
      const existingOrder = orders[existingOrderIndex];
      const newItems: OrderItem[] = cartItems.map((c, i) => ({
        ...c,
        id: `item_r2_${Math.random().toString(36).substring(2, 9)}_${i}`,
        round: 2,
        status: 'pending'
      }));

      const updatedItems = [...existingOrder.items, ...newItems];
      const subtotal = updatedItems.reduce((sum, item) => {
        let variantMultiplier = 1;
        if (item.variant === 'Small') variantMultiplier = 0.85;
        if (item.variant === 'Large') variantMultiplier = 1.25;
        const addOnsTotal = item.addOns.reduce((aSum, a) => aSum + a.price, 0);
        return sum + (Math.round(item.menuItem.price * variantMultiplier) + addOnsTotal) * item.quantity;
      }, 0);
      const gst = Math.round(subtotal * 0.05);
      const grandTotal = subtotal + gst;

      setOrders(prev => prev.map(o => o.id === existingOrder.id ? {
        ...o,
        items: updatedItems,
        subtotal,
        gst,
        grandTotal,
        status: 'pending' // reset to pending so kitchen gets notification
      } : o));

      addNotification(`🍴 Table ${tableNum} placed Round 2 additions!`, 'info');
    } else {
      // NEW SESSION: Round 1
      const orderId = `ORD-${Math.floor(1000 + Math.random() * 9000)}`;
      const orderItems: OrderItem[] = cartItems.map((c, i) => ({
        ...c,
        id: `item_r1_${Math.random().toString(36).substring(2, 9)}_${i}`,
        round: 1,
        status: 'pending'
      }));

      const subtotal = orderItems.reduce((sum, item) => {
        let variantMultiplier = 1;
        if (item.variant === 'Small') variantMultiplier = 0.85;
        if (item.variant === 'Large') variantMultiplier = 1.25;
        const addOnsTotal = item.addOns.reduce((aSum, a) => aSum + a.price, 0);
        return sum + (Math.round(item.menuItem.price * variantMultiplier) + addOnsTotal) * item.quantity;
      }, 0);
      const gst = Math.round(subtotal * 0.05);
      const grandTotal = subtotal + gst;

      const newOrder: Order = {
        id: orderId,
        tableNumber: tableNum,
        items: orderItems,
        status: 'pending',
        createdAt: new Date().toISOString(),
        subtotal,
        gst,
        grandTotal,
        tableStatus: 'occupied'
      };

      setOrders(prev => [...prev, newOrder]);
      setTables(prev => prev.map(t => t.id === tableNum ? { ...t, status: 'occupied', currentOrderId: orderId } : t));
      
      // Clear previous cancel message for this session
      setTableCancelMessages(prev => ({ ...prev, [tableNum]: null }));
      addNotification(`🆕 New Order ${orderId} received from Table ${tableNum}!`, 'success');
    }
  };

  // Flow 2: Update Order Status (KDS, Waiter, and User Timeline clicks)
  const handleUpdateOrderStatus = (orderId: string, status: OrderStatus) => {
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status } : o));

    const targetOrder = orders.find(o => o.id === orderId);
    if (!targetOrder) return;

    if (status === 'preparing') {
      setTables(prev => prev.map(t => t.id === targetOrder.tableNumber ? { ...t, status: 'occupied' } : t));
      addNotification(`🍳 Kitchen started preparing Order ${orderId}`, 'info');
    } else if (status === 'ready') {
      addNotification(`🛎️ Order ${orderId} is READY FOR PICKUP!`, 'success');
    } else if (status === 'served') {
      setTables(prev => prev.map(t => t.id === targetOrder.tableNumber ? { ...t, status: 'occupied' } : t));
      addNotification(`🚀 Order ${orderId} served to Table ${targetOrder.tableNumber}`, 'success');
    }
  };

  // Flow 3: Request Bill (Guest side)
  const handleRequestBill = (tableNum: number) => {
    setTables(prev => prev.map(t => t.id === tableNum ? { ...t, status: 'bill_requested' } : t));
    
    // Sync order state
    const activeOrder = orders.find(o => o.tableNumber === tableNum && o.status !== 'served' && o.status !== 'cancelled');
    if (activeOrder) {
      setOrders(prev => prev.map(o => o.id === activeOrder.id ? { ...o, tableStatus: 'bill_requested' } : o));
    }

    addNotification(`💰 Table ${tableNum} has requested the bill! Check POS terminal.`, 'alert');
  };

  // Flow 4: Manager Authenticated Cancellation (KDS side)
  const handleCancelOrder = (orderId: string, reason: string) => {
    const targetOrder = orders.find(o => o.id === orderId);
    if (!targetOrder) return;

    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status: 'cancelled' } : o));
    setTables(prev => prev.map(t => t.id === targetOrder.tableNumber ? { ...t, status: 'free', currentOrderId: undefined } : t));
    
    // Pass cancel reason to table so guest phone shows red overlay
    setTableCancelMessages(prev => ({ ...prev, [targetOrder.tableNumber]: reason }));
    addNotification(`❌ Order ${orderId} cancelled: ${reason}`, 'alert');
  };

  // Flow 5: Notify Delay (Owner Desk side)
  const handleTriggerNotifyDelay = (orderId: string) => {
    const targetOrder = orders.find(o => o.id === orderId);
    if (!targetOrder) return;

    const msg = "Your order is taking a little longer than expected. We apologise for the wait.";
    setTableDelayMessages(prev => ({ ...prev, [targetOrder.tableNumber]: msg }));
    addNotification(`⚠️ Delay notice dispatched to Table ${targetOrder.tableNumber}`, 'info');
  };

  // Flow 6: Settle Bill POS Checkout (Owner POS side)
  const handleSettleBill = (
    tableNum: number, 
    paymentMethod: 'UPI' | 'Cash' | 'Card' | 'Split',
    splitDetails?: { cash: number; upi: number }
  ) => {
    const activeOrder = orders.find(o => o.tableNumber === tableNum && o.status !== 'served' && o.status !== 'cancelled');
    if (!activeOrder) return;

    // Mark order status as served (representing paid & closed in history)
    setOrders(prev => prev.map(o => o.id === activeOrder.id ? { ...o, status: 'served', tableStatus: 'empty' } : o));
    
    // Set table to cleaning
    setTables(prev => prev.map(t => t.id === tableNum ? { ...t, status: 'cleaning', currentOrderId: undefined } : t));

    // Clear messages
    setTableDelayMessages(prev => ({ ...prev, [tableNum]: null }));
    setTableCancelMessages(prev => ({ ...prev, [tableNum]: null }));

    const settleMethodText = paymentMethod === 'Split' && splitDetails 
      ? `Split (Cash ₹${splitDetails.cash} + UPI ₹${splitDetails.upi})` 
      : paymentMethod;

    addNotification(`✅ Table ${tableNum} bill settled via ${settleMethodText}! Total: ₹${activeOrder.grandTotal}`, 'success');
  };

  const handleUpdateTableStatus = (tableId: number, status: RestaurantTable['status']) => {
    setTables(prev => prev.map(t => t.id === tableId ? { ...t, status } : t));
    
    if (status === 'free') {
      // Clear associated messages and order links
      setTables(prev => prev.map(t => t.id === tableId ? { ...t, currentOrderId: undefined } : t));
      setTableDelayMessages(prev => ({ ...prev, [tableId]: null }));
      setTableCancelMessages(prev => ({ ...prev, [tableId]: null }));
      addNotification(`🧹 Table ${tableId} is cleared and ready for new guests.`, 'info');
    }
  };

  const handleNavigateToDemo = (subView?: 'menu' | 'kitchen' | 'owner') => {
    setCurrentTab('demo');
    if (subView) {
      setDemoSubView(subView);
    }
  };

  // Get active order id for Table 12 (primary guest table in demo)
  const table12ActiveOrder = orders.find(o => o.tableNumber === 12 && o.status !== 'served' && o.status !== 'cancelled');
  const table12ActiveOrderId = table12ActiveOrder ? table12ActiveOrder.id : null;

  return (
    <div className="min-h-screen bg-[#FAF8F3] flex flex-col relative text-[#101828]">
      
      {/* Dynamic leaf & gold canvas background */}
      <CherryBlossomCanvas />

      {/* Main Top Header Navigation */}
      <header className="sticky top-0 w-full z-50 bg-[#FAF8F3]/85 backdrop-blur-md border-b border-[#101828]/10 select-none">
        <div className="flex justify-between items-center max-w-[1280px] mx-auto px-6 md:px-16 h-20">
          
          {/* Logo */}
          <button 
            onClick={() => setCurrentTab('landing')}
            className="flex items-center gap-2.5 text-left cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-full bg-[#0B5CCB]/10 border border-[#0B5CCB]/20 flex items-center justify-center text-[#0B5CCB] group-hover:bg-[#0B5CCB]/15 transition">
              <Sprout size={20} />
            </div>
            <div>
              <span className="font-display font-black text-2xl tracking-tight text-[#101828] block leading-none">RestOS</span>
              <span className="text-[10px] text-gray-400 block tracking-widest font-bold uppercase mt-0.5">Unified Atrium</span>
            </div>
          </button>

          {/* Navigation Links */}
          <nav className="hidden md:flex gap-8 items-center h-full">
            <button 
              onClick={() => setCurrentTab('landing')}
              className={`font-semibold text-xs uppercase tracking-widest cursor-pointer transition ${
                currentTab === 'landing' 
                  ? 'text-[#0B5CCB] border-b-2 border-[#0B5CCB] py-2' 
                  : 'text-gray-500 hover:text-[#0B5CCB] py-2'
              }`}
            >
              Overview
            </button>
            <button 
              onClick={() => setCurrentTab('about')}
              className={`font-semibold text-xs uppercase tracking-widest cursor-pointer transition ${
                currentTab === 'about' 
                  ? 'text-[#0B5CCB] border-b-2 border-[#0B5CCB] py-2' 
                  : 'text-gray-500 hover:text-[#0B5CCB] py-2'
              }`}
            >
              About Us
            </button>
            <button 
              onClick={() => handleNavigateToDemo('menu')}
              className={`font-semibold text-xs uppercase tracking-widest cursor-pointer transition ${
                currentTab === 'demo'
                  ? 'text-[#0B5CCB] py-2' 
                  : 'text-gray-500 hover:text-[#0B5CCB] py-2'
              }`}
            >
              Live Playground
            </button>
          </nav>

          {/* Call-to-action */}
          <button 
            onClick={() => handleNavigateToDemo('menu')}
            className="bg-[#0B5CCB] hover:opacity-95 text-white font-extrabold px-6 py-3 rounded-2xl text-xs tracking-wider bounce-effect cursor-pointer"
          >
            Start Operations Live
          </button>
        </div>
      </header>

      {/* Main Body Content */}
      <main className="flex-1 max-w-[1280px] w-full mx-auto px-6 md:px-16 py-8 relative z-20">
        
        {currentTab === 'landing' ? (
          <LandingPage onNavigateToDemo={handleNavigateToDemo} />
        ) : currentTab === 'about' ? (
          <AboutUsPage />
        ) : (
          /* Live operations arena */
          <div className="space-y-6">
            
            {/* Live Synchronized Hub Controller */}
            <div className="bg-white border border-[#101828]/10 rounded-3xl p-5 md:p-6 luxury-shadow flex flex-col md:flex-row md:items-center justify-between gap-5 select-none relative overflow-hidden">
              <div className="space-y-1">
                <div className="flex items-center gap-1.5 bg-[#0B5CCB]/10 border border-[#0B5CCB]/15 py-1 px-3 rounded-full w-max">
                  <Zap size={11} className="text-[#0B5CCB] animate-pulse" />
                  <span className="text-[10px] text-[#0B5CCB] font-extrabold uppercase tracking-widest">Dynamic Sync Engine</span>
                </div>
                <h3 className="font-display font-black text-xl text-[#101828] tracking-tight">RestOS Interactive Operations Arena</h3>
                <p className="text-xs text-gray-500 max-w-2xl leading-relaxed font-medium">
                  Toggle layouts below. You can view all three systems **side-by-side in the Connected Arena** (highly recommended for desktop) or focus on single screens.
                </p>
              </div>

              {/* Mode Selectors */}
              <div className="flex gap-2 shrink-0">
                <button
                  onClick={() => setDemoLayoutMode('arena')}
                  className={`flex items-center gap-1.5 px-4 py-2.5 rounded-2xl text-xs font-bold cursor-pointer transition-all-custom ${
                    demoLayoutMode === 'arena' 
                      ? 'bg-[#101828] text-white shadow-md' 
                      : 'bg-gray-150 hover:bg-gray-200 text-gray-700'
                  }`}
                >
                  <Columns size={13} />
                  <span>Connected Arena</span>
                </button>
                <button
                  onClick={() => setDemoLayoutMode('tabs')}
                  className={`flex items-center gap-1.5 px-4 py-2.5 rounded-2xl text-xs font-bold cursor-pointer transition-all-custom ${
                    demoLayoutMode === 'tabs' 
                      ? 'bg-[#101828] text-white shadow-md' 
                      : 'bg-gray-150 hover:bg-gray-200 text-gray-700'
                  }`}
                >
                  <Smartphone size={13} />
                  <span>Isolated Terminals</span>
                </button>
              </div>
            </div>

            {/* TAB SELECTORS FOR ISOLATED TABS MODE */}
            {demoLayoutMode === 'tabs' && (
              <div className="flex gap-1.5 bg-[#101828]/5 p-1 rounded-2xl max-w-md">
                {[
                  { id: 'menu', label: '1. Customer Phone' },
                  { id: 'kitchen', label: '2. Kitchen Monitor (KDS)' },
                  { id: 'owner', label: '3. Owner POS Desk' }
                ].map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => setDemoSubView(tab.id as any)}
                    className={`flex-1 px-3 py-2 rounded-xl text-xs font-bold transition cursor-pointer text-center ${
                      demoSubView === tab.id
                        ? 'bg-[#0B5CCB] text-white shadow-sm'
                        : 'text-gray-600 hover:text-[#0B5CCB]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            )}

            {/* RENDER MODE A: CONNECTED ARENA (3-Column Layout on Desktop) */}
            {demoLayoutMode === 'arena' ? (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                
                {/* Column 1: Customer Phone Mockup (lg:col-span-3.5) */}
                <div className="lg:col-span-4 flex flex-col space-y-4 items-center">
                  <div className="text-center">
                    <span className="text-[10px] uppercase font-extrabold tracking-wider text-gray-400 bg-gray-100 px-2 py-0.5 rounded-md">Terminal 1</span>
                    <h4 className="font-display font-black text-sm text-[#101828] mt-1">Guest Ordering App</h4>
                  </div>
                  <CustomerMenuView
                    activeOrderId={table12ActiveOrderId}
                    orders={orders}
                    onPlaceOrder={handlePlaceOrder}
                    onRequestBill={handleRequestBill}
                    onUpdateOrderStatus={handleUpdateOrderStatus}
                    tableNumber={12}
                    delayMessage={tableDelayMessages[12] || null}
                    onClearDelayMessage={() => setTableDelayMessages(prev => ({ ...prev, 12: null }))}
                    onCancelReceived={tableCancelMessages[12] || null}
                    onClearCancelMessage={() => setTableCancelMessages(prev => ({ ...prev, 12: null }))}
                  />
                </div>

                {/* Column 2: Kitchen Display System (lg:col-span-4) */}
                <div className="lg:col-span-4 flex flex-col space-y-4">
                  <div className="text-center">
                    <span className="text-[10px] uppercase font-extrabold tracking-wider text-gray-400 bg-gray-100 px-2 py-0.5 rounded-md">Terminal 2</span>
                    <h4 className="font-display font-black text-sm text-[#101828] mt-1">Kitchen Monitor (KDS)</h4>
                  </div>
                  <KitchenDisplaySystem
                    orders={orders}
                    onUpdateOrderStatus={handleUpdateOrderStatus}
                    onCancelOrder={handleCancelOrder}
                  />
                </div>

                {/* Column 3: Owner Analytics & POS (lg:col-span-4.5) */}
                <div className="lg:col-span-4 flex flex-col space-y-4">
                  <div className="text-center">
                    <span className="text-[10px] uppercase font-extrabold tracking-wider text-gray-400 bg-gray-100 px-2 py-0.5 rounded-md">Terminal 3</span>
                    <h4 className="font-display font-black text-sm text-[#101828] mt-1">Owner Command & POS</h4>
                  </div>
                  <OwnerDashboard
                    orders={orders}
                    tables={tables}
                    onUpdateTableStatus={handleUpdateTableStatus}
                    onUpdateOrderStatus={handleUpdateOrderStatus}
                    onTriggerNotifyDelay={handleTriggerNotifyDelay}
                    onSettleBill={handleSettleBill}
                  />
                </div>

              </div>
            ) : (
              /* RENDER MODE B: ISOLATED TABS VIEW */
              <div className="animate-fade-in">
                {demoSubView === 'menu' && (
                  <div className="flex flex-col items-center py-4">
                    <CustomerMenuView
                      activeOrderId={table12ActiveOrderId}
                      orders={orders}
                      onPlaceOrder={handlePlaceOrder}
                      onRequestBill={handleRequestBill}
                      onUpdateOrderStatus={handleUpdateOrderStatus}
                      tableNumber={12}
                      delayMessage={tableDelayMessages[12] || null}
                      onClearDelayMessage={() => setTableDelayMessages(prev => ({ ...prev, 12: null }))}
                      onCancelReceived={tableCancelMessages[12] || null}
                      onClearCancelMessage={() => setTableCancelMessages(prev => ({ ...prev, 12: null }))}
                    />
                  </div>
                )}

                {demoSubView === 'kitchen' && (
                  <KitchenDisplaySystem
                    orders={orders}
                    onUpdateOrderStatus={handleUpdateOrderStatus}
                    onCancelOrder={handleCancelOrder}
                  />
                )}

                {demoSubView === 'owner' && (
                  <OwnerDashboard
                    orders={orders}
                    tables={tables}
                    onUpdateTableStatus={handleUpdateTableStatus}
                    onUpdateOrderStatus={handleUpdateOrderStatus}
                    onTriggerNotifyDelay={handleTriggerNotifyDelay}
                    onSettleBill={handleSettleBill}
                  />
                )}
              </div>
            )}

          </div>
        )}
      </main>

      {/* Floating Instructions Box */}
      {showTesterGuide && (
        <div className="fixed bottom-4 left-4 z-50 max-w-xs md:max-w-sm bg-[#FAF8F3] border border-[#101828]/15 p-4 rounded-3xl luxury-shadow flex gap-3 text-xs animate-slide-up leading-relaxed shadow-xl select-none">
          <div className="w-5 h-5 rounded-full bg-[#0B5CCB]/15 text-[#0B5CCB] font-bold flex items-center justify-center shrink-0">
            i
          </div>
          <div className="space-y-2">
            <div>
              <h4 className="font-display font-black text-[#101828] leading-none">RestOS Operations Guide</h4>
              <p className="text-[10px] text-gray-500 mt-1 font-medium">This app simulates a synchronized restaurant ecosystem:</p>
            </div>
            <ul className="list-decimal list-inside space-y-1 text-gray-600 pl-0.5 font-medium">
              <li>Open the <strong>Guest menu</strong> (left phone) and place an order.</li>
              <li>Accept, cook, or advance it inside the <strong>Kitchen monitor</strong> (middle).</li>
              <li>Checkout/settle split cash bills in the <strong>POS Desk</strong> (right) to increase revenue!</li>
            </ul>
            <button 
              onClick={() => setShowTesterGuide(false)}
              className="text-[#0B5CCB] font-extrabold hover:underline block pt-1 cursor-pointer"
            >
              Understood, let's play [Close]
            </button>
          </div>
        </div>
      )}

      {/* FLOAT NOTIFICATION TOAST BOX */}
      <div className="fixed top-24 right-6 z-50 space-y-2.5 max-w-sm pointer-events-none select-none">
        {notifications.map(n => {
          let badgeColor = 'bg-white border-gray-200';
          if (n.type === 'success') badgeColor = 'bg-white border-[#34C759]/40';
          if (n.type === 'alert') badgeColor = 'bg-white border-[#FF5A5F]/40';

          return (
            <div 
              key={n.id} 
              className={`p-3.5 rounded-2xl border luxury-shadow flex items-center gap-2.5 text-xs font-bold animate-slide-up pointer-events-auto ${badgeColor}`}
            >
              <span className={`w-2 h-2 rounded-full ${
                n.type === 'success' ? 'bg-[#34C759]' : n.type === 'alert' ? 'bg-[#FF5A5F]' : 'bg-[#0B5CCB]'
              }`}></span>
              <p className="text-gray-700 leading-snug">{n.message}</p>
            </div>
          );
        })}
      </div>

      {/* Footer */}
      <footer className="bg-white border-t border-[#101828]/10 z-20">
        <div className="max-w-[1280px] mx-auto px-6 md:px-16 py-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="space-y-1 select-none">
            <span className="font-display font-black text-lg text-[#0B5CCB]">RestOS</span>
            <p className="text-gray-400 text-xs font-medium">
              © 2026 RestOS Systems. All rights reserved. Crafted for premium restaurant operations.
            </p>
            <p className="text-gray-400 text-xs font-semibold mt-1">
              Contact: John Doe | johndoe@example.com
            </p>
          </div>
          <div className="flex flex-wrap gap-x-8 gap-y-2">
            <button onClick={() => setCurrentTab('landing')} className="text-xs text-gray-500 hover:text-[#0B5CCB] transition underline cursor-pointer">Philosophy</button>
            <button onClick={() => handleNavigateToDemo('menu')} className="text-xs text-gray-500 hover:text-[#0B5CCB] transition underline cursor-pointer">Guest App</button>
            <button onClick={() => handleNavigateToDemo('kitchen')} className="text-xs text-gray-500 hover:text-[#0B5CCB] transition underline cursor-pointer">Kitchen Board</button>
            <button onClick={() => handleNavigateToDemo('owner')} className="text-xs text-gray-500 hover:text-[#0B5CCB] transition underline cursor-pointer">POS Dashboard</button>
          </div>
        </div>
      </footer>

    </div>
  );
}
