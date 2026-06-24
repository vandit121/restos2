import { useState, useEffect } from 'react';
import { Order, OrderStatus } from '../types';
import { 
  Clock, 
  Flame, 
  Check, 
  X, 
  AlertTriangle, 
  Bell, 
  ShieldAlert,
  Play,
  CheckCircle,
  AlertCircle
} from 'lucide-react';

interface KitchenDisplaySystemProps {
  orders: Order[];
  onUpdateOrderStatus: (orderId: string, status: OrderStatus) => void;
  onCancelOrder: (orderId: string, reason: string) => void;
}

export default function KitchenDisplaySystem({
  orders,
  onUpdateOrderStatus,
  onCancelOrder
}: KitchenDisplaySystemProps) {
  const [currentTime, setCurrentTime] = useState(new Date());
  
  // Cancel Flow State
  const [cancellingOrderId, setCancellingOrderId] = useState<string | null>(null);
  const [managerPin, setManagerPin] = useState('');
  const [cancelReason, setCancelReason] = useState('Item unavailable');
  const [pinError, setPinError] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const playSound = (freq: number, type: OscillatorType = 'sine', duration: number = 0.3) => {
    try {
      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      gain.gain.setValueAtTime(0.06, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch (e) {
      // AudioContext blocked
    }
  };

  const handleAccept = (orderId: string) => {
    playSound(440, 'triangle', 0.2); // A4 note
    onUpdateOrderStatus(orderId, 'preparing');
  };

  const handleSetReady = (orderId: string) => {
    // Double chime for readiness
    playSound(523.25, 'sine', 0.15); // C5
    setTimeout(() => playSound(659.25, 'sine', 0.3), 120); // E5
    onUpdateOrderStatus(orderId, 'ready');
  };

  const handleStartCancel = (orderId: string) => {
    setCancellingOrderId(orderId);
    setManagerPin('');
    setPinError(false);
  };

  const handleSubmitCancel = () => {
    if (managerPin === '1234') {
      if (cancellingOrderId) {
        onCancelOrder(cancellingOrderId, cancelReason);
        playSound(220, 'sawtooth', 0.4); // low buzz
      }
      setCancellingOrderId(null);
      setPinError(false);
    } else {
      setPinError(true);
      playSound(150, 'square', 0.3); // bad buzz
    }
  };

  // Helper to calculate order age / timer
  const getOrderTimerStr = (createdAt: string) => {
    const start = new Date(createdAt).getTime();
    const now = currentTime.getTime();
    const diff = Math.max(0, now - start);
    const mins = Math.floor(diff / 60000);
    const secs = Math.floor((diff % 60000) / 1000);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const getTimerColor = (createdAt: string) => {
    const start = new Date(createdAt).getTime();
    const diff = currentTime.getTime() - start;
    if (diff > 900000) return 'text-[#FF5A5F]'; // > 15 mins (Red alert)
    if (diff > 600000) return 'text-[#FFC857]'; // > 10 mins (Yellow warning)
    return 'text-[#34C759]'; // < 10 mins (Green okay)
  };

  const activeOrdersCount = orders.filter(o => o.status !== 'served' && o.status !== 'cancelled').length;

  const newOrders = orders.filter(o => o.status === 'pending');
  const preparingOrders = orders.filter(o => o.status === 'preparing');
  const readyOrders = orders.filter(o => o.status === 'ready');

  return (
    <div className="w-full bg-[#101828] text-white p-6 rounded-[32px] border border-white/5 flex flex-col font-sans select-none overflow-hidden relative">
      
      {/* KDS Monitor Header */}
      <div className="flex justify-between items-center border-b border-white/10 pb-4 mb-5 flex-wrap gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#FF5A5F] animate-ping"></span>
            <h3 className="font-extrabold text-xl tracking-tight uppercase">Kitchen Display System (KDS)</h3>
          </div>
          <p className="text-xs text-gray-400">
            Today's Orders • <span className="text-[#34C759] font-bold">{activeOrdersCount} Active</span>
          </p>
        </div>

        {/* Clock & Status */}
        <div className="flex items-center gap-4 bg-white/5 px-4 py-2 rounded-2xl border border-white/10">
          <div className="flex items-center gap-1.5 font-mono text-sm text-gray-300">
            <Clock size={14} className="text-[#FAF8F3]/60" />
            <span>{currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}</span>
          </div>
          <span className="text-white/20">|</span>
          <span className="text-[10px] bg-[#34C759]/10 text-[#34C759] px-2 py-0.5 rounded-md font-bold uppercase tracking-wider">
            Online
          </span>
        </div>
      </div>

      {/* Grid of Monitor Columns */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 min-h-[480px]">
        
        {/* Column 1: NEW ORDERS (lg:col-span-5) */}
        <div className="lg:col-span-5 bg-white/5 p-4 rounded-3xl border border-white/5 flex flex-col space-y-4">
          <div className="flex justify-between items-center border-b border-white/10 pb-2">
            <div className="flex items-center gap-2">
              <Bell size={16} className="text-[#0B5CCB]" />
              <h4 className="font-extrabold text-sm uppercase tracking-wider">New Orders</h4>
            </div>
            <span className="bg-[#0B5CCB] text-white text-[11px] font-bold px-2 py-0.5 rounded-full font-mono">
              {newOrders.length}
            </span>
          </div>

          <div className="flex-1 overflow-y-auto space-y-4 max-h-[420px] pr-1 scrollbar-thin">
            {newOrders.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center py-20 text-gray-500 text-xs italic">
                No new orders received.
              </div>
            ) : (
              newOrders.map(order => {
                const timerColor = getTimerColor(order.createdAt);
                return (
                  <div key={order.id} className="bg-white/5 border border-white/10 rounded-2xl p-4 space-y-3 hover:bg-white/10 transition">
                    <div className="flex justify-between items-start">
                      <div>
                        <h5 className="font-extrabold text-[#FAF8F3]">Table {order.tableNumber}</h5>
                        <p className="text-[10px] text-gray-500 font-mono">{order.id}</p>
                      </div>
                      <div className={`font-mono text-xs font-bold bg-white/5 px-2 py-0.5 rounded-lg flex items-center gap-1 border border-white/5 ${timerColor}`}>
                        <Clock size={11} />
                        <span>{getOrderTimerStr(order.createdAt)}</span>
                      </div>
                    </div>

                    {/* Order Items */}
                    <div className="border-t border-dashed border-white/10 pt-2 space-y-1 text-xs">
                      {order.items.map((item, idx) => (
                        <div key={idx} className="flex justify-between text-gray-300">
                          <div>
                            <span className="font-extrabold text-white pr-1.5">{item.quantity}x</span>
                            <span>{item.menuItem.name}</span>
                            <span className="text-[9px] text-gray-500 block">
                              Size: {item.variant} • Spice: {item.spiceLevel}
                            </span>
                            {item.addOns.length > 0 && (
                              <span className="text-[9px] text-[#FFC857] block">
                                Add: {item.addOns.map(a => a.name).join(', ')}
                              </span>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>

                    {order.specialInstructions && (
                      <div className="bg-[#FFC857]/10 text-[#FFC857] border border-[#FFC857]/20 p-2 rounded-xl text-[10px]">
                        <strong>Note:</strong> "{order.specialInstructions}"
                      </div>
                    )}

                    {/* Actions */}
                    <div className="flex gap-2 pt-1">
                      <button 
                        onClick={() => handleAccept(order.id)}
                        className="flex-1 bg-[#34C759] hover:bg-[#34C759]/90 text-white font-bold text-xs py-2 rounded-xl transition cursor-pointer flex justify-center items-center gap-1.5 shadow-sm"
                      >
                        <Flame size={12} /> Accept
                      </button>
                      <button 
                        onClick={() => handleStartCancel(order.id)}
                        className="bg-[#FF5A5F]/20 hover:bg-[#FF5A5F]/35 text-[#FF5A5F] font-bold text-xs px-3 rounded-xl transition border border-[#FF5A5F]/10 cursor-pointer"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Column 2: IN PROGRESS (lg:col-span-4) */}
        <div className="lg:col-span-4 bg-white/5 p-4 rounded-3xl border border-white/5 flex flex-col space-y-4">
          <div className="flex justify-between items-center border-b border-white/10 pb-2">
            <div className="flex items-center gap-2">
              <Flame size={16} className="text-[#FFC857] animate-pulse" />
              <h4 className="font-extrabold text-sm uppercase tracking-wider">In Progress</h4>
            </div>
            <span className="bg-[#FFC857] text-[#101828] text-[11px] font-bold px-2 py-0.5 rounded-full font-mono">
              {preparingOrders.length}
            </span>
          </div>

          <div className="flex-1 overflow-y-auto space-y-4 max-h-[420px] pr-1 scrollbar-thin">
            {preparingOrders.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center py-20 text-gray-500 text-xs italic">
                No active cooking tickets.
              </div>
            ) : (
              preparingOrders.map(order => {
                const timerColor = getTimerColor(order.createdAt);
                return (
                  <div key={order.id} className="bg-white/5 border border-[#FFC857]/30 rounded-2xl p-4 space-y-3">
                    <div className="flex justify-between items-start">
                      <div>
                        <h5 className="font-extrabold text-[#FAF8F3]">Table {order.tableNumber}</h5>
                        <p className="text-[10px] text-gray-500 font-mono">{order.id}</p>
                      </div>
                      <div className={`font-mono text-xs font-bold bg-white/5 px-2 py-0.5 rounded-lg flex items-center gap-1 border border-white/5 ${timerColor}`}>
                        <Clock size={11} className="animate-spin text-[#FFC857]" />
                        <span>{getOrderTimerStr(order.createdAt)}</span>
                      </div>
                    </div>

                    {/* Items */}
                    <div className="border-t border-dashed border-white/10 pt-2 space-y-2 text-xs">
                      {order.items.map((item, idx) => (
                        <div key={idx} className="flex justify-between text-gray-300">
                          <div>
                            <span className="font-extrabold text-[#FFC857] pr-1.5">{item.quantity}x</span>
                            <span>{item.menuItem.name}</span>
                            <span className="text-[9px] text-gray-500 block">
                              Size: {item.variant} • Spice: {item.spiceLevel}
                            </span>
                            {item.addOns.length > 0 && (
                              <span className="text-[9px] text-[#FFC857] block">
                                Add: {item.addOns.map(a => a.name).join(', ')}
                              </span>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>

                    {order.specialInstructions && (
                      <div className="bg-[#FFC857]/5 text-gray-400 border border-white/5 p-2 rounded-xl text-[10px] italic">
                        "{order.specialInstructions}"
                      </div>
                    )}

                    {/* Ready CTA */}
                    <button 
                      onClick={() => handleSetReady(order.id)}
                      className="w-full bg-[#FAF8F3] hover:bg-gray-150 text-[#101828] font-bold text-xs py-2 rounded-xl transition cursor-pointer flex justify-center items-center gap-1.5 shadow-sm border border-white/10"
                    >
                      <CheckCircle size={12} className="text-[#34C759]" /> Mark Ready
                    </button>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Column 3: READY FOR PICKUP BANNER (lg:col-span-3) */}
        <div className="lg:col-span-3 bg-white/5 p-4 rounded-3xl border border-white/5 flex flex-col space-y-4">
          <div className="flex justify-between items-center border-b border-white/10 pb-2">
            <h4 className="font-extrabold text-sm uppercase tracking-wider text-[#34C759]">Ready for Pickup</h4>
            <span className="bg-[#34C759] text-white text-[11px] font-bold px-2 py-0.5 rounded-full font-mono">
              {readyOrders.length}
            </span>
          </div>

          <div className="flex-1 overflow-y-auto space-y-4 max-h-[420px] pr-1 scrollbar-none">
            {readyOrders.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center py-20 text-gray-500 text-xs italic text-center">
                Waiting for plates.
              </div>
            ) : (
              readyOrders.map(order => (
                <div key={order.id} className="bg-[#34C759]/10 border border-[#34C759]/30 rounded-2xl p-4 text-center space-y-3 relative overflow-hidden animate-pulse-ring">
                  <div className="absolute top-0 right-0 w-2 h-full bg-[#34C759]"></div>
                  <div>
                    <h5 className="font-extrabold text-lg text-white">READY FOR PICKUP</h5>
                    <p className="text-xs font-extrabold text-[#34C759] mt-1">Table {order.tableNumber}</p>
                    <p className="text-[10px] text-gray-400 font-mono">{order.id}</p>
                  </div>
                  <div className="text-xs text-gray-300 font-medium">
                    {order.items.map((i, idx) => (
                      <div key={idx}>{i.quantity}x {i.menuItem.name}</div>
                    ))}
                  </div>
                  <button
                    onClick={() => onUpdateOrderStatus(order.id, 'served')}
                    className="w-full bg-[#34C759] hover:bg-[#34C759]/90 text-white font-bold text-xs py-2 rounded-xl transition cursor-pointer"
                  >
                    🚀 Waiter Served
                  </button>
                </div>
              ))
            )}
          </div>
        </div>

      </div>

      {/* Cancel Order Manager PIN Modal */}
      {cancellingOrderId && (
        <div className="absolute inset-0 bg-black/70 flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-[#101828] border border-white/10 p-6 rounded-3xl max-w-sm w-full space-y-4 shadow-2xl">
            <div className="flex items-center gap-2 text-[#FF5A5F]">
              <ShieldAlert size={24} />
              <h4 className="font-extrabold text-base uppercase tracking-wider">Manager Authentication</h4>
            </div>

            <p className="text-xs text-gray-400 leading-snug">
              Order <span className="font-mono text-white font-bold">{cancellingOrderId}</span> requires manager authorisation to cancel.
            </p>

            {/* PIN Input */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold uppercase tracking-wider text-gray-500 block">Manager PIN</label>
              <input
                type="password"
                maxLength={4}
                value={managerPin}
                onChange={(e) => {
                  setManagerPin(e.target.value);
                  setPinError(false);
                }}
                placeholder="••••"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-3.5 py-2.5 text-center text-white tracking-widest font-mono text-lg focus:outline-none focus:border-[#FF5A5F]"
              />
              <p className="text-[9px] text-[#FFC857] font-semibold">Demo PIN is: 1234</p>
              {pinError && (
                <p className="text-xs text-[#FF5A5F] font-bold">❌ Incorrect PIN. Please try again.</p>
              )}
            </div>

            {/* Reason */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold uppercase tracking-wider text-gray-500 block">Cancellation Reason</label>
              <select
                value={cancelReason}
                onChange={(e) => setCancelReason(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
              >
                <option value="Item unavailable">Item unavailable</option>
                <option value="Kitchen capacity full">Kitchen capacity full</option>
                <option value="Guest request">Guest request</option>
                <option value="Technical issue">Technical issue</option>
              </select>
            </div>

            {/* CTAs */}
            <div className="flex gap-2 pt-2">
              <button
                onClick={handleSubmitCancel}
                className="flex-1 bg-[#FF5A5F] hover:bg-[#FF5A5F]/90 text-white font-bold text-xs py-2.5 rounded-xl transition cursor-pointer"
              >
                Authorize Cancel
              </button>
              <button
                onClick={() => setCancellingOrderId(null)}
                className="bg-white/10 hover:bg-white/15 text-gray-300 font-bold text-xs px-4 rounded-xl transition border border-white/5 cursor-pointer"
              >
                Back
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
