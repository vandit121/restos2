import { useState, useEffect } from 'react';
import { MenuItem, CartItem, Order, OrderItem } from '../types';
import { INITIAL_MENU_ITEMS } from '../data';
import { 
  Plus, 
  Minus, 
  Check, 
  ShoppingCart, 
  ChevronLeft, 
  Clock, 
  AlertCircle, 
  X,
  ChevronRight,
  Sparkles,
  Info,
  DollarSign
} from 'lucide-react';

interface CustomerMenuViewProps {
  activeOrderId: string | null;
  orders: Order[];
  onPlaceOrder: (items: CartItem[], tableNumber: number) => void;
  onRequestBill: (tableNumber: number) => void;
  onUpdateOrderStatus: (orderId: string, status: any) => void;
  tableNumber: number;
  delayMessage: string | null;
  onClearDelayMessage: () => void;
  onCancelReceived: string | null;
  onClearCancelMessage: () => void;
}

export default function CustomerMenuView({
  activeOrderId,
  orders,
  onPlaceOrder,
  onRequestBill,
  onUpdateOrderStatus,
  tableNumber,
  delayMessage,
  onClearDelayMessage,
  onCancelReceived,
  onClearCancelMessage
}: CustomerMenuViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('starters');
  const [cart, setCart] = useState<Omit<CartItem, 'note'> & { note?: string }[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  
  // Customization Options
  const [selectedVariant, setSelectedVariant] = useState<'Small' | 'Regular' | 'Large'>('Regular');
  const [selectedSpice, setSelectedSpice] = useState<'None' | 'Mild' | 'Medium' | 'Hot' | 'Extra Hot'>('Medium');
  const [selectedAddOns, setSelectedAddOns] = useState<{ name: string; price: number }[]>([]);
  const [specialInstructions, setSpecialInstructions] = useState('');
  const [itemQuantity, setItemQuantity] = useState(1);

  // Active Order details
  const activeOrder = orders.find(o => o.id === activeOrderId);

  // Categories list
  const categories = [
    { id: 'starters', label: 'Starters' },
    { id: 'sushi', label: 'Sushi' },
    { id: 'ramen', label: 'Ramen' },
    { id: 'rice bowls', label: 'Rice Bowls' },
    { id: 'mains', label: 'Mains' },
    { id: 'desserts', label: 'Desserts' },
    { id: 'beverages', label: 'Beverages' },
    { id: 'mocktails', label: 'Mocktails' },
    { id: 'kids menu', label: 'Kids Menu' },
    { id: 'specials', label: 'Specials' }
  ];

  const filteredItems = INITIAL_MENU_ITEMS.filter(item => item.category === selectedCategory);

  const handleOpenItem = (item: MenuItem) => {
    setSelectedItem(item);
    setSelectedVariant('Regular');
    setSelectedSpice(item.category === 'ramen' || item.category === 'mains' ? 'Medium' : 'None');
    setSelectedAddOns([]);
    setSpecialInstructions('');
    setItemQuantity(1);
  };

  const toggleAddOn = (name: string, price: number) => {
    setSelectedAddOns(prev => {
      const exists = prev.find(a => a.name === name);
      if (exists) {
        return prev.filter(a => a.name !== name);
      } else {
        return [...prev, { name, price }];
      }
    });
  };

  const handleAddToCart = () => {
    if (!selectedItem) return;
    const newItem = {
      menuItem: selectedItem,
      quantity: itemQuantity,
      variant: selectedVariant,
      spiceLevel: selectedSpice,
      addOns: selectedAddOns,
      note: specialInstructions.trim() || undefined
    };

    setCart(prev => {
      // check if item with identical options is in cart
      const matchIndex = prev.findIndex(item => 
        item.menuItem.id === newItem.menuItem.id &&
        item.variant === newItem.variant &&
        item.spiceLevel === newItem.spiceLevel &&
        JSON.stringify(item.addOns.map(a => a.name).sort()) === JSON.stringify(newItem.addOns.map(a => a.name).sort()) &&
        item.note === newItem.note
      );

      if (matchIndex > -1) {
        const updated = [...prev];
        updated[matchIndex].quantity += newItem.quantity;
        return updated;
      }
      return [...prev, newItem];
    });

    setSelectedItem(null);
  };

  const updateCartQuantity = (index: number, change: number) => {
    setCart(prev => {
      const updated = [...prev];
      const newQty = updated[index].quantity + change;
      if (newQty <= 0) {
        updated.splice(index, 1);
      } else {
        updated[index].quantity = newQty;
      }
      return updated;
    });
  };

  const calculateCartSubtotal = () => {
    return cart.reduce((sum, item) => {
      const addOnsTotal = item.addOns.reduce((aSum, a) => aSum + a.price, 0);
      let variantMultiplier = 1;
      if (item.variant === 'Small') variantMultiplier = 0.85;
      if (item.variant === 'Large') variantMultiplier = 1.25;
      const basePrice = Math.round(item.menuItem.price * variantMultiplier);
      return sum + (basePrice + addOnsTotal) * item.quantity;
    }, 0);
  };

  const handlePlaceOrderSubmit = () => {
    if (cart.length === 0) return;
    // Pass to parent
    onPlaceOrder(cart as CartItem[], tableNumber);
    setCart([]);
    setIsCartOpen(false);
  };

  // Groups items by round for active table session
  const getItemsByRound = () => {
    if (!activeOrder) return { r1: [], r2: [] };
    const r1 = activeOrder.items.filter(item => item.round === 1);
    const r2 = activeOrder.items.filter(item => item.round === 2);
    return { r1, r2 };
  };

  const { r1, r2 } = getItemsByRound();

  const getStatusNumber = (status: string) => {
    switch (status) {
      case 'pending': return 1;
      case 'preparing': return 2;
      case 'ready': return 3;
      case 'served': return 4;
      default: return 0;
    }
  };

  const currentStatusNumber = activeOrder ? getStatusNumber(activeOrder.status) : 0;

  return (
    <div className="relative w-full max-w-[360px] mx-auto bg-[#FAF8F3] rounded-[48px] border-[12px] border-[#101828] aspect-[9/19] flex flex-col shadow-2xl overflow-hidden select-none font-sans">
      
      {/* Phone Status Bar */}
      <div className="absolute top-0 left-0 w-full h-8 bg-transparent text-[#101828] flex justify-between items-center px-8 text-[11px] font-bold z-50">
        <span>12:34 PM</span>
        {/* Notch */}
        <div className="w-28 h-5 bg-[#101828] rounded-b-2xl absolute top-0 left-1/2 transform -translate-x-1/2"></div>
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-[#34C759] inline-block animate-pulse"></span>
          <span>5G</span>
        </div>
      </div>

      {/* Screen Body */}
      <div className="flex-1 overflow-y-auto pt-9 pb-14 px-4 relative flex flex-col">
        
        {/* Delay Notification Banner */}
        {delayMessage && (
          <div className="absolute top-10 left-3 right-3 bg-[#FFC857] text-[#101828] text-xs font-semibold p-3 rounded-2xl shadow-lg border border-[#101828]/10 animate-bounce z-50 flex justify-between items-start gap-2">
            <div>
              <p className="font-bold">⚠️ Notice from host</p>
              <p className="text-[10px] mt-0.5 font-medium leading-tight">{delayMessage}</p>
            </div>
            <button onClick={onClearDelayMessage} className="text-[#101828]/60 hover:text-[#101828] font-bold">
              <X size={14} />
            </button>
          </div>
        )}

        {/* Cancellation Message Banner */}
        {onCancelReceived && (
          <div className="absolute top-10 left-3 right-3 bg-[#FF5A5F] text-white text-xs font-semibold p-3 rounded-2xl shadow-lg border border-[#101828]/10 animate-pulse z-50 flex justify-between items-start gap-2">
            <div>
              <p className="font-bold">❌ Order Cancelled</p>
              <p className="text-[10px] mt-0.5 font-medium leading-tight">{onCancelReceived}</p>
            </div>
            <button onClick={onClearCancelMessage} className="text-white/60 hover:text-white font-bold">
              <X size={14} />
            </button>
          </div>
        )}

        {/* Guest View: Order Placed / Tracking & Bill Request States */}
        {activeOrder ? (
          <div className="flex-1 flex flex-col justify-between pt-4">
            <div className="space-y-4">
              
              {/* Header */}
              <div className="flex justify-between items-center bg-[#101828] text-white p-4 rounded-3xl">
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-[#FAF8F3]/60 font-bold">Current Session</p>
                  <h4 className="font-extrabold text-sm">Table {tableNumber} • RestOS</h4>
                </div>
                <div className="bg-[#FAF8F3]/10 text-xs px-2.5 py-1 rounded-full font-mono font-bold">
                  {activeOrder.id}
                </div>
              </div>

              {/* Status Timeline */}
              {activeOrder.status !== 'cancelled' ? (
                <div className="bg-white border border-[#101828]/10 p-4 rounded-3xl shadow-sm">
                  <h5 className="text-xs font-extrabold text-[#101828] mb-3 flex items-center gap-1.5">
                    <Clock size={13} className="text-[#0B5CCB]" />
                    Live Order Tracker
                  </h5>

                  {/* Vertical Timeline */}
                  <div className="space-y-3.5 pl-1.5">
                    {/* Step 1: Accepted */}
                    <div 
                      onClick={() => onUpdateOrderStatus(activeOrder.id, 'pending')}
                      className="flex gap-3 items-center cursor-pointer group"
                    >
                      <div className={`w-5 h-5 rounded-full flex items-center justify-center border text-[9px] font-bold ${
                        currentStatusNumber >= 1 
                          ? 'bg-[#0B5CCB] border-[#0B5CCB] text-white' 
                          : 'bg-white border-gray-300 text-gray-400'
                      }`}>
                        {currentStatusNumber > 1 ? <Check size={10} /> : '1'}
                      </div>
                      <span className={`text-xs font-bold ${currentStatusNumber === 1 ? 'text-[#0B5CCB]' : 'text-gray-500'}`}>
                        Order Accepted
                      </span>
                    </div>

                    {/* Step 2: Preparing */}
                    <div 
                      onClick={() => onUpdateOrderStatus(activeOrder.id, 'preparing')}
                      className="flex gap-3 items-center cursor-pointer group"
                    >
                      <div className={`w-5 h-5 rounded-full flex items-center justify-center border text-[9px] font-bold ${
                        currentStatusNumber >= 2 
                          ? 'bg-[#0B5CCB] border-[#0B5CCB] text-white animate-pulse' 
                          : 'bg-white border-gray-300 text-gray-400'
                      }`}>
                        {currentStatusNumber > 2 ? <Check size={10} /> : '2'}
                      </div>
                      <span className={`text-xs font-bold ${currentStatusNumber === 2 ? 'text-[#0B5CCB]' : 'text-gray-500'}`}>
                        Preparing in Kitchen
                      </span>
                    </div>

                    {/* Step 3: Ready */}
                    <div 
                      onClick={() => onUpdateOrderStatus(activeOrder.id, 'ready')}
                      className="flex gap-3 items-center cursor-pointer group"
                    >
                      <div className={`w-5 h-5 rounded-full flex items-center justify-center border text-[9px] font-bold ${
                        currentStatusNumber >= 3 
                          ? 'bg-[#34C759] border-[#34C759] text-white' 
                          : 'bg-white border-gray-300 text-gray-400'
                      }`}>
                        {currentStatusNumber > 3 ? <Check size={10} /> : '3'}
                      </div>
                      <span className={`text-xs font-bold ${currentStatusNumber === 3 ? 'text-[#34C759]' : 'text-gray-500'}`}>
                        Ready for Pickup
                      </span>
                    </div>

                    {/* Step 4: Served */}
                    <div 
                      onClick={() => onUpdateOrderStatus(activeOrder.id, 'served')}
                      className="flex gap-3 items-center cursor-pointer group"
                    >
                      <div className={`w-5 h-5 rounded-full flex items-center justify-center border text-[9px] font-bold ${
                        currentStatusNumber >= 4 
                          ? 'bg-[#101828] border-[#101828] text-white' 
                          : 'bg-white border-gray-300 text-gray-400'
                      }`}>
                        4
                      </div>
                      <span className={`text-xs font-bold ${currentStatusNumber === 4 ? 'text-[#101828]' : 'text-gray-500'}`}>
                        Served at Table
                      </span>
                    </div>
                  </div>

                  <p className="text-[9px] text-[#0B5CCB] mt-3 font-semibold text-center italic bg-[#0B5CCB]/5 py-1 rounded-xl">
                    💡 Click tracker steps to simulate progress!
                  </p>
                </div>
              ) : (
                <div className="bg-[#FF5A5F]/10 border border-[#FF5A5F]/20 p-4 rounded-3xl text-center space-y-2">
                  <AlertCircle className="text-[#FF5A5F] mx-auto" size={24} />
                  <h5 className="text-xs font-bold text-[#FF5A5F]">Session Cancelled</h5>
                  <p className="text-[10px] text-gray-600 leading-snug">
                    This order was cancelled because items were unavailable. Please request help from your server.
                  </p>
                </div>
              )}

              {/* Order Rounds Summary */}
              {activeOrder.status !== 'cancelled' && (
                <div className="bg-white border border-[#101828]/10 p-4 rounded-3xl shadow-sm space-y-3">
                  <h6 className="text-[11px] font-extrabold text-[#101828] uppercase tracking-wider border-b pb-1.5">
                    Your Order Log
                  </h6>
                  
                  <div className="max-h-[140px] overflow-y-auto space-y-2.5 pr-0.5">
                    {/* Round 1 */}
                    {r1.length > 0 && (
                      <div className="space-y-1">
                        <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">Round 1</span>
                        {r1.map((item, idx) => (
                          <div key={idx} className="flex justify-between text-xs font-medium text-gray-700">
                            <span>{item.quantity}x {item.menuItem.name} <span className="text-[10px] text-gray-400">({item.variant})</span></span>
                            <span>₹{item.menuItem.price * item.quantity}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Round 2 */}
                    {r2.length > 0 && (
                      <div className="space-y-1 border-t border-dashed pt-2">
                        <span className="text-[9px] font-bold text-[#0B5CCB] uppercase tracking-widest">Round 2</span>
                        {r2.map((item, idx) => (
                          <div key={idx} className="flex justify-between text-xs font-medium text-gray-700">
                            <span>{item.quantity}x {item.menuItem.name} <span className="text-[10px] text-gray-400">({item.variant})</span></span>
                            <span>₹{item.menuItem.price * item.quantity}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Summary math */}
                  <div className="border-t pt-2 space-y-1 text-xs font-bold text-[#101828]">
                    <div className="flex justify-between font-normal text-gray-500">
                      <span>Subtotal</span>
                      <span>₹{activeOrder.subtotal}</span>
                    </div>
                    <div className="flex justify-between font-normal text-gray-500">
                      <span>GST (5%)</span>
                      <span>₹{activeOrder.gst}</span>
                    </div>
                    <div className="flex justify-between text-sm font-extrabold text-[#101828]">
                      <span>Grand Total</span>
                      <span>₹{activeOrder.grandTotal}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Actions for active session */}
            <div className="space-y-2 pb-2">
              {activeOrder.tableStatus === 'bill_requested' ? (
                <div className="bg-[#FFC857] text-[#101828] text-center p-3 rounded-2xl font-bold text-xs border border-[#101828]/10">
                  ⏳ Bill Requested. Waiting for Cashier...
                </div>
              ) : activeOrder.status !== 'cancelled' ? (
                <div className="grid grid-cols-2 gap-2">
                  <button 
                    onClick={() => {
                      // Trigger Order More flow
                      // By setting a flag or simply letting them see the menu but keeping their active order ID
                      // We will clear the cart and let them add more items, and placing order will create Round 2.
                      onUpdateOrderStatus(activeOrder.id, 'served'); // assure it is served before ordering more
                      alert("Menu is active. Add items to cart to place Round 2!");
                    }}
                    className="bg-[#FAF8F3] hover:bg-gray-100 border border-[#101828] text-[#101828] font-bold text-xs py-3 rounded-2xl transition cursor-pointer text-center"
                  >
                    🍴 Order More
                  </button>
                  <button 
                    onClick={() => onRequestBill(tableNumber)}
                    className="bg-[#0B5CCB] hover:opacity-90 text-white font-bold text-xs py-3 rounded-2xl transition cursor-pointer text-center shadow-md"
                  >
                    💳 Request Bill
                  </button>
                </div>
              ) : (
                <button 
                  onClick={() => onUpdateOrderStatus(activeOrder.id, 'pending')} // reset
                  className="w-full bg-[#101828] text-white font-bold text-xs py-3 rounded-2xl transition cursor-pointer"
                >
                  Restart Demo Order
                </button>
              )}
            </div>

          </div>
        ) : (
          // Menu Browser View
          <div className="flex-1 flex flex-col justify-between">
            <div className="space-y-4">
              
              {/* Table Info Header */}
              <div className="flex justify-between items-center py-2 border-b border-gray-200">
                <div>
                  <h4 className="font-extrabold text-lg text-[#101828] tracking-tight">Table {tableNumber}</h4>
                  <p className="text-[10px] text-gray-500 font-semibold tracking-wider uppercase">Guest Digital Menu</p>
                </div>
                <div className="bg-[#34C759]/10 text-[#34C759] text-[10px] px-2.5 py-1 rounded-full font-bold">
                  ● Session Active
                </div>
              </div>

              {/* Horizontal Scroll Categories */}
              <div className="flex gap-2 overflow-x-auto pb-1.5 scrollbar-none -mx-4 px-4">
                {categories.map(cat => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`px-4 py-2 rounded-full text-xs font-bold transition shrink-0 cursor-pointer ${
                      selectedCategory === cat.id
                        ? 'bg-[#0B5CCB] text-[#FAF8F3] shadow-sm'
                        : 'bg-white text-gray-600 border border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>

              {/* Menu Cards List */}
              <div className="space-y-3 max-h-[300px] overflow-y-auto pr-0.5">
                {filteredItems.map(item => (
                  <div
                    key={item.id}
                    onClick={() => handleOpenItem(item)}
                    className="bg-white border border-[#101828]/5 hover:border-[#101828]/15 rounded-3xl p-3 flex gap-3 cursor-pointer transition shadow-sm group"
                  >
                    {/* Item Image */}
                    <div className="w-20 h-20 rounded-2xl overflow-hidden shrink-0 bg-gray-100 border border-gray-100">
                      <img 
                        src={item.image} 
                        alt={item.name} 
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                        loading="lazy"
                      />
                    </div>

                    {/* Item Info */}
                    <div className="flex-1 flex flex-col justify-between py-0.5">
                      <div className="space-y-0.5">
                        <div className="flex justify-between items-center">
                          <h4 className="font-extrabold text-sm text-[#101828] leading-tight group-hover:text-[#0B5CCB] transition-colors">
                            {item.name}
                          </h4>
                          <span className={`w-3.5 h-3.5 border flex items-center justify-center shrink-0 ${
                            item.isVeg ? 'border-green-600' : 'border-red-600'
                          }`}>
                            <span className={`w-1.5 h-1.5 rounded-full ${
                              item.isVeg ? 'bg-green-600' : 'bg-red-600'
                            }`}></span>
                          </span>
                        </div>
                        <p className="text-[10px] text-gray-500 leading-snug line-clamp-2 pr-1">
                          {item.description}
                        </p>
                      </div>
                      <div className="flex justify-between items-center mt-1">
                        <span className="font-extrabold text-xs text-[#101828]">₹{item.price}</span>
                        <span className="text-[9px] font-extrabold text-[#0B5CCB] bg-[#0B5CCB]/10 hover:bg-[#0B5CCB] hover:text-white px-3 py-1 rounded-full transition-colors">
                          + ADD
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Sticky Cart ( floating bar ) */}
            {cart.length > 0 && (
              <div 
                onClick={() => setIsCartOpen(true)}
                className="bg-[#101828] text-white p-3 rounded-2xl flex justify-between items-center shadow-lg border border-[#FAF8F3]/10 cursor-pointer animate-slide-up hover:opacity-95 transition-all mt-4"
              >
                <div className="flex items-center gap-2">
                  <div className="bg-[#FAF8F3]/10 p-2 rounded-xl relative">
                    <ShoppingCart size={15} className="text-[#FAF8F3]" />
                    <span className="absolute -top-1.5 -right-1.5 bg-[#FF5A5F] text-white text-[9px] font-extrabold rounded-full w-4.5 h-4.5 flex items-center justify-center">
                      {cart.reduce((s, c) => s + c.quantity, 0)}
                    </span>
                  </div>
                  <div>
                    <p className="text-[9px] text-[#FAF8F3]/60 font-bold uppercase leading-none">Your Cart</p>
                    <p className="font-extrabold text-xs text-[#FAF8F3] mt-0.5">₹{calculateCartSubtotal()}</p>
                  </div>
                </div>
                <div className="flex items-center gap-1 text-xs font-bold text-[#FAF8F3]">
                  <span>View Cart</span>
                  <ChevronRight size={14} />
                </div>
              </div>
            )}

          </div>
        )}

      </div>

      {/* Item Customizations Bottom Sheet */}
      {selectedItem && (
        <div className="absolute inset-0 bg-[#101828]/50 flex items-end justify-center z-50 animate-fade-in">
          <div className="bg-white w-full rounded-t-[36px] border-t border-[#101828]/10 max-h-[82%] overflow-y-auto p-5 space-y-4 animate-slide-up">
            
            {/* Header */}
            <div className="flex justify-between items-start">
              <div>
                <div className="flex items-center gap-1.5">
                  <span className={`w-3.5 h-3.5 border flex items-center justify-center shrink-0 ${
                    selectedItem.isVeg ? 'border-green-600' : 'border-red-600'
                  }`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${
                      selectedItem.isVeg ? 'bg-green-600' : 'bg-red-600'
                    }`}></span>
                  </span>
                  <span className="text-[10px] text-gray-400 font-extrabold uppercase tracking-widest">
                    {selectedItem.category}
                  </span>
                </div>
                <h3 className="font-extrabold text-lg text-[#101828] mt-1">{selectedItem.name}</h3>
              </div>
              <button 
                onClick={() => setSelectedItem(null)} 
                className="bg-gray-100 hover:bg-gray-200 text-gray-600 p-1.5 rounded-full transition"
              >
                <X size={15} />
              </button>
            </div>

            {/* Product Card Image */}
            <div className="w-full h-32 rounded-2xl overflow-hidden border bg-gray-100">
              <img src={selectedItem.image} alt={selectedItem.name} className="w-full h-full object-cover" />
            </div>

            {/* Description */}
            <p className="text-xs text-gray-500 leading-snug">{selectedItem.description}</p>

            {/* Variant Option */}
            <div className="space-y-1.5">
              <h5 className="text-[10px] font-extrabold text-[#101828] uppercase tracking-wider">Choose Variant</h5>
              <div className="flex gap-2">
                {(['Small', 'Regular', 'Large'] as const).map(v => {
                  let vMultiplier = 1;
                  if (v === 'Small') vMultiplier = 0.85;
                  if (v === 'Large') vMultiplier = 1.25;
                  const priceStr = Math.round(selectedItem.price * vMultiplier);

                  return (
                    <button
                      key={v}
                      onClick={() => setSelectedVariant(v)}
                      className={`flex-1 py-2 px-1 text-center rounded-xl text-xs font-bold border transition ${
                        selectedVariant === v
                          ? 'bg-[#0B5CCB]/10 border-[#0B5CCB] text-[#0B5CCB]'
                          : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'
                      }`}
                    >
                      <p>{v}</p>
                      <p className="text-[10px] text-gray-400 font-medium">₹{priceStr}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Spice Option (if Ramen/Mains/Starters) */}
            {(selectedItem.category === 'ramen' || selectedItem.category === 'mains' || selectedItem.category === 'starters') && (
              <div className="space-y-1.5">
                <h5 className="text-[10px] font-extrabold text-[#101828] uppercase tracking-wider">Spice Level</h5>
                <div className="flex gap-1.5 overflow-x-auto pb-0.5">
                  {(['None', 'Mild', 'Medium', 'Hot', 'Extra Hot'] as const).map(spice => (
                    <button
                      key={spice}
                      onClick={() => setSelectedSpice(spice)}
                      className={`py-1.5 px-3 rounded-full text-[10px] font-bold border transition shrink-0 ${
                        selectedSpice === spice
                          ? 'bg-[#101828] text-white border-[#101828]'
                          : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'
                      }`}
                    >
                      {spice}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Addons Option */}
            <div className="space-y-1.5">
              <h5 className="text-[10px] font-extrabold text-[#101828] uppercase tracking-wider font-sans">Add-ons</h5>
              <div className="space-y-2">
                {[
                  { name: 'Extra Cheese', price: 50 },
                  { name: 'Extra Egg', price: 40 },
                  { name: 'Extra Sauce', price: 30 },
                  { name: 'Nori Sheets', price: 20 }
                ].map(add => {
                  const isChecked = selectedAddOns.some(a => a.name === add.name);
                  return (
                    <div 
                      key={add.name}
                      onClick={() => toggleAddOn(add.name, add.price)}
                      className="flex justify-between items-center bg-gray-50 hover:bg-gray-100/80 p-2.5 rounded-xl border border-gray-100 cursor-pointer text-xs"
                    >
                      <div className="flex items-center gap-2 font-medium text-gray-700">
                        <div className={`w-4 h-4 rounded border flex items-center justify-center ${
                          isChecked ? 'bg-[#0B5CCB] border-[#0B5CCB] text-white' : 'bg-white border-gray-300'
                        }`}>
                          {isChecked && <Check size={11} />}
                        </div>
                        <span>{add.name}</span>
                      </div>
                      <span className="font-bold text-gray-500">+₹{add.price}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Special Instructions Input */}
            <div className="space-y-1.5">
              <h5 className="text-[10px] font-extrabold text-[#101828] uppercase tracking-wider">Special Instructions</h5>
              <input
                type="text"
                value={specialInstructions}
                onChange={(e) => setSpecialInstructions(e.target.value)}
                placeholder="Less salt please"
                className="w-full bg-gray-50 text-xs px-3.5 py-2.5 rounded-xl focus:outline-none focus:ring-1 focus:ring-[#0B5CCB] border border-gray-100 text-[#101828]"
              />
            </div>

            {/* Add to Cart CTA */}
            <button
              onClick={handleAddToCart}
              className="w-full bg-[#0B5CCB] hover:opacity-95 text-white font-bold text-xs py-3.5 rounded-2xl shadow-md transition"
            >
              Add To Cart
            </button>
          </div>
        </div>
      )}

      {/* Cart Page Overlay */}
      {isCartOpen && (
        <div className="absolute inset-0 bg-[#101828]/50 flex items-end justify-center z-50 animate-fade-in">
          <div className="bg-[#FAF8F3] w-full rounded-t-[36px] max-h-[88%] overflow-y-auto p-5 space-y-4 animate-slide-up flex flex-col">
            
            {/* Header */}
            <div className="flex justify-between items-center pb-2 border-b">
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => setIsCartOpen(false)} 
                  className="hover:text-[#0B5CCB] transition p-1 hover:bg-gray-100 rounded-full"
                >
                  <ChevronLeft size={18} />
                </button>
                <h3 className="font-extrabold text-[#101828] text-base">Your Cart</h3>
              </div>
              <span className="text-xs text-gray-500 font-bold">Table {tableNumber}</span>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto space-y-3 max-h-[220px] pr-0.5">
              {cart.map((item, idx) => {
                const addOnsTotal = item.addOns.reduce((aSum, a) => aSum + a.price, 0);
                let variantMultiplier = 1;
                if (item.variant === 'Small') variantMultiplier = 0.85;
                if (item.variant === 'Large') variantMultiplier = 1.25;
                const basePrice = Math.round(item.menuItem.price * variantMultiplier);
                const itemTotal = (basePrice + addOnsTotal) * item.quantity;

                return (
                  <div key={idx} className="bg-white border border-gray-100 p-3 rounded-2xl space-y-2 shadow-sm flex justify-between items-start gap-3">
                    <div className="space-y-1">
                      <div className="flex items-center gap-1.5">
                        <span className={`w-2.5 h-2.5 border flex items-center justify-center shrink-0 ${
                          item.menuItem.isVeg ? 'border-green-600' : 'border-red-600'
                        }`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${
                            item.menuItem.isVeg ? 'bg-green-600' : 'bg-red-600'
                          }`}></span>
                        </span>
                        <h4 className="font-extrabold text-xs text-[#101828]">{item.menuItem.name}</h4>
                      </div>
                      <p className="text-[10px] text-gray-500">
                        {item.variant} • Spice: {item.spiceLevel}
                      </p>
                      {item.addOns.length > 0 && (
                        <p className="text-[9px] text-[#0B5CCB] font-semibold bg-[#0B5CCB]/5 py-0.5 px-1.5 rounded w-max">
                          Extras: {item.addOns.map(a => a.name).join(', ')}
                        </p>
                      )}
                      {item.note && (
                        <p className="text-[9px] text-amber-600 italic bg-amber-50 py-0.5 px-1.5 rounded w-max">
                          "{item.note}"
                        </p>
                      )}
                      <p className="font-extrabold text-xs text-[#101828] pt-1">₹{itemTotal}</p>
                    </div>

                    <div className="flex items-center gap-2 bg-gray-50 border p-1 rounded-full shrink-0">
                      <button 
                        onClick={() => updateCartQuantity(idx, -1)}
                        className="p-1 text-gray-500 hover:text-[#0B5CCB] transition hover:bg-white rounded-full"
                      >
                        <Minus size={11} />
                      </button>
                      <span className="font-extrabold text-xs text-[#101828] w-4 text-center">{item.quantity}</span>
                      <button 
                        onClick={() => updateCartQuantity(idx, 1)}
                        className="p-1 text-gray-500 hover:text-[#0B5CCB] transition hover:bg-white rounded-full"
                      >
                        <Plus size={11} />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Calculations & Receipt */}
            <div className="bg-white border border-gray-100 p-4 rounded-3xl space-y-2 shadow-sm text-xs font-semibold text-[#101828] mt-auto">
              <div className="flex justify-between text-gray-500 font-normal">
                <span>Items Subtotal</span>
                <span>₹{calculateCartSubtotal()}</span>
              </div>
              <div className="flex justify-between text-gray-500 font-normal">
                <span>GST (5%)</span>
                <span>₹{Math.round(calculateCartSubtotal() * 0.05)}</span>
              </div>
              <div className="border-t border-dashed pt-2 flex justify-between text-sm font-extrabold text-[#101828]">
                <span>Grand Total</span>
                <span>₹{Math.round(calculateCartSubtotal() * 1.05)}</span>
              </div>
            </div>

            {/* Checkout CTA */}
            <button 
              onClick={handlePlaceOrderSubmit}
              disabled={cart.length === 0}
              className="w-full bg-[#0B5CCB] hover:opacity-95 text-white font-bold text-xs py-3.5 rounded-2xl shadow-md transition disabled:opacity-50"
            >
              Place Order (ಅಡುಗೆ ಮನೆ)
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
