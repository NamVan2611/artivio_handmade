"use client";
import { useState } from 'react';

export default function CheckoutForm({ onSubmit }: { onSubmit: (data: any) => void }) {
  const [shippingName, setShippingName] = useState('');
  const [shippingPhone, setShippingPhone] = useState('');
  const [shippingAddress, setShippingAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('COD');
  const [note, setNote] = useState('');

  return (
    <form className="space-y-5" onSubmit={(e) => { e.preventDefault(); onSubmit({ shippingName, shippingPhone, shippingAddress, paymentMethod, note }); }}>
      <div>
        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
          <span>🚚</span> Shipping Information
        </h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Full name *</label>
            <input 
              className="input-clean" 
              placeholder="Enter your full name"
              value={shippingName} 
              onChange={e => setShippingName(e.target.value)} 
              required 
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Phone number *</label>
            <input 
              className="input-clean" 
              placeholder="Enter your phone number"
              value={shippingPhone} 
              onChange={e => setShippingPhone(e.target.value)} 
              required 
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Delivery address *</label>
            <textarea 
              className="input-clean" 
              placeholder="Enter your complete delivery address"
              value={shippingAddress} 
              onChange={e => setShippingAddress(e.target.value)} 
              rows={3}
              required 
            />
          </div>
        </div>
      </div>

      <div>
        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
          <span>💳</span> Payment Method
        </h2>
        <div className="space-y-2">
          <label className="flex items-center gap-3 p-4 border-2 rounded-lg cursor-pointer hover:bg-gray-50 transition">
            <input 
              type="radio" 
              name="payment" 
              value="COD" 
              checked={paymentMethod === 'COD'}
              onChange={e => setPaymentMethod(e.target.value)}
              className="w-4 h-4"
            />
            <div className="flex-1">
              <span className="font-medium">💰 Cash on Delivery (COD)</span>
              <p className="text-xs text-gray-600">Pay when you receive your order</p>
            </div>
          </label>

          <label className="flex items-center gap-3 p-4 border-2 rounded-lg cursor-pointer hover:bg-gray-50 transition">
            <input 
              type="radio" 
              name="payment" 
              value="BANK_TRANSFER" 
              checked={paymentMethod === 'BANK_TRANSFER'}
              onChange={e => setPaymentMethod(e.target.value)}
              className="w-4 h-4"
            />
            <div className="flex-1">
              <span className="font-medium">🏦 Bank Transfer</span>
              <p className="text-xs text-gray-600">Transfer money to our bank account</p>
            </div>
          </label>

          <label className="flex items-center gap-3 p-4 border-2 rounded-lg cursor-pointer hover:bg-gray-50 transition">
            <input 
              type="radio" 
              name="payment" 
              value="E_WALLET" 
              checked={paymentMethod === 'E_WALLET'}
              onChange={e => setPaymentMethod(e.target.value)}
              className="w-4 h-4"
            />
            <div className="flex-1">
              <span className="font-medium">📱 E-Wallet</span>
              <p className="text-xs text-gray-600">Momo, ZaloPay, ViettelPay</p>
            </div>
          </label>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          📝 Additional Notes (Optional)
        </label>
        <textarea 
          className="input-clean" 
          placeholder="Any special instructions for your order..."
          value={note} 
          onChange={e => setNote(e.target.value)} 
          rows={3} 
        />
      </div>

      <button className="btn-primary w-full py-3 text-base" type="submit">
        ✅ Place Order
      </button>
    </form>
  );
}





