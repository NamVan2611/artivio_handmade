import Link from 'next/link'

export default function OrderSummary({ subtotal }: { subtotal: number }) {
  const shipping = subtotal > 0 ? 30000 : 0
  const total = subtotal + shipping
  
  return (
    <div className="card p-6 space-y-4">
      <h2 className="text-xl font-bold mb-4">Order Summary</h2>
      
      <div className="space-y-3">
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Subtotal</span>
          <span className="font-medium">{subtotal.toLocaleString()} ₫</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Shipping</span>
          <span className="font-medium">{shipping.toLocaleString()} ₫</span>
        </div>
        <div className="flex justify-between text-xs text-gray-500">
          <span>Estimated delivery: 3-5 days</span>
        </div>
      </div>
      
      <hr className="border-gray-200" />
      
      <div className="flex justify-between text-lg font-bold">
        <span>Total</span>
        <span className="text-brand-blue">{total.toLocaleString()} ₫</span>
      </div>
      
      <Link href="/checkout" className="btn-primary w-full mt-4">
        🛒 Proceed to Checkout
      </Link>
      
      <div className="pt-4 border-t border-gray-200">
        <div className="flex items-center gap-2 text-xs text-gray-500">
          <span>🔒</span>
          <span>Secure checkout with SSL encryption</span>
        </div>
      </div>
    </div>
  )
}





