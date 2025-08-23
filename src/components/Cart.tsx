import React from 'react';
import { ShoppingCart, Plus, Minus, Trash2, Receipt, Printer, Bluetooth } from 'lucide-react';
import { CartItem } from '../types';
import { thermalPrinter, PrintData } from '../utils/thermalPrinter';

interface CartProps {
  cartItems: CartItem[];
  onUpdateQuantity: (id: string, quantity: number) => void;
  onRemoveFromCart: (id: string) => void;
  onSale: (cartItems: CartItem[], total: number) => void;
}

const Cart: React.FC<CartProps> = ({ cartItems, onUpdateQuantity, onRemoveFromCart, onSale }) => {
  const [isPrinterConnected, setIsPrinterConnected] = React.useState(false);
  const [isConnecting, setIsConnecting] = React.useState(false);
  const [isPrinting, setIsPrinting] = React.useState(false);

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const gstRate = 0.05;
  const gstAmount = subtotal * gstRate;
  const grandTotal = subtotal + gstAmount;

  const connectToPrinter = async () => {
    setIsConnecting(true);
    try {
      const connected = await thermalPrinter.connect();
      setIsPrinterConnected(connected);
      if (connected) {
        alert('Printer connected successfully!');
      } else {
        alert('Failed to connect to printer. Please try again.');
      }
    } catch (error) {
      console.error('Printer connection error:', error);
      alert('Error connecting to printer. Make sure Bluetooth is enabled and the printer is discoverable.');
    } finally {
      setIsConnecting(false);
    }
  };

  const printBill = async () => {
    if (!isPrinterConnected) {
      alert('Please connect to a printer first.');
      return;
    }

    if (cartItems.length === 0) {
      alert('Cart is empty. Add items before printing.');
      return;
    }

    setIsPrinting(true);
    try {
      const printData: PrintData = {
        restaurantName: 'Golden Dragon',
        address: 'Chinese Restaurant, City Center',
        phone: '+91 98765 43210',
        orderNumber: `GD${Date.now().toString().slice(-6)}`,
        date: new Date().toLocaleString(),
        items: cartItems.map(item => ({
          name: item.name,
          quantity: item.quantity,
          price: item.price,
          total: item.price * item.quantity
        })),
        subtotal,
        gst: gstAmount,
        grandTotal
      };

      const success = await thermalPrinter.printReceipt(printData);
      if (success) {
        // Record the sale
        onSale(cartItems, grandTotal);
        alert('Bill printed successfully!');
      } else {
        alert('Failed to print bill. Please check printer connection.');
      }
    } catch (error) {
      console.error('Print error:', error);
      alert('Error printing bill. Please try again.');
    } finally {
      setIsPrinting(false);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="flex items-center gap-3 mb-6">
        <ShoppingCart className="w-6 h-6 text-red-600" />
        <h2 className="text-xl font-semibold text-gray-800">Order Summary</h2>
      </div>

      {cartItems.length === 0 ? (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <ShoppingCart className="w-8 h-8 text-gray-400" />
          </div>
          <p className="text-gray-500">Your cart is empty</p>
          <p className="text-sm text-gray-400 mt-1">Add items from the menu to get started</p>
        </div>
      ) : (
        <>
          {/* Cart Items */}
          <div className="space-y-4 mb-6">
            {cartItems.map((item) => (
              <div key={item.id} className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-16 h-16 object-cover rounded-lg"
                />
                
                <div className="flex-1">
                  <h3 className="font-medium text-gray-800">{item.name}</h3>
                  <p className="text-red-600 font-semibold">₹{item.price}</p>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2 bg-white rounded-lg border border-gray-200">
                    <button
                      onClick={() => onUpdateQuantity(item.id, Math.max(1, item.quantity - 1))}
                      className="p-2 hover:bg-gray-100 transition-colors"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="px-3 py-2 font-medium min-w-[3rem] text-center">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                      className="p-2 hover:bg-gray-100 transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>

                  <button
                    onClick={() => onRemoveFromCart(item.id)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Billing Summary */}
          <div className="border-t border-gray-200 pt-6">
            <div className="space-y-3">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>₹{subtotal.toFixed(2)}</span>
              </div>
              
              <div className="flex justify-between text-gray-600">
                <span>GST (5%)</span>
                <span>₹{gstAmount.toFixed(2)}</span>
              </div>
              
              <div className="flex justify-between text-lg font-semibold text-gray-800 pt-3 border-t border-gray-200">
                <span>Grand Total</span>
                <span>₹{grandTotal.toFixed(2)}</span>
              </div>
            </div>

            <div className="mt-6 space-y-3">
              {/* Printer Connection Button */}
              <button
                onClick={connectToPrinter}
                disabled={isConnecting || isPrinterConnected}
                className={`w-full py-3 px-4 rounded-lg font-medium transition-colors flex items-center justify-center gap-2 ${
                  isPrinterConnected
                    ? 'bg-green-100 text-green-700 border border-green-200'
                    : 'bg-blue-600 text-white hover:bg-blue-700'
                }`}
              >
                <Bluetooth className="w-5 h-5" />
                {isConnecting
                  ? 'Connecting...'
                  : isPrinterConnected
                  ? 'Printer Connected'
                  : 'Connect Printer'
                }
              </button>

              {/* Print Bill Button */}
              <button
                onClick={printBill}
                disabled={!isPrinterConnected || isPrinting || cartItems.length === 0}
                className="w-full bg-green-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
              >
                <Printer className="w-5 h-5" />
                {isPrinting ? 'Printing...' : 'Print Bill'}
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;