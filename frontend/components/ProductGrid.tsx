import ProductCard from './ProductCard';

type Product = {
  id: number;
  name: string;
  price: number;
  imageUrl?: string;
}

export default function ProductGrid({ products }: { products: Product[] }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
      {products.map(p => (
        <ProductCard key={p.id} {...p} />
      ))}
    </div>
  )
}

