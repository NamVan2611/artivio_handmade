type Props = {
  name: string;
  price: number;
  quantity: number;
  imageUrl?: string;
}

export default function CartItem({ name, price, quantity, imageUrl }: Props) {
  return (
    <div className="flex items-center gap-4 py-4 border-b border-gray-200">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={imageUrl || 'https://picsum.photos/120'} alt={name} className="w-20 h-20 rounded object-cover" />
      <div className="flex-1">
        <div className="font-medium">{name}</div>
        <div className="text-sm text-gray-500">Qty: {quantity}</div>
      </div>
      <div className="font-semibold">{(price * quantity).toLocaleString()} ₫</div>
    </div>
  )
}





