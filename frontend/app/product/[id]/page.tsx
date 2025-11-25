import ProductDetailClient from './client-page'
import AuthGuard from '@/components/AuthGuard'

export default function ProductDetail({ params }: { params: { id: string } }) {
  return (
    <AuthGuard>
      <ProductDetailClient id={params.id} />
    </AuthGuard>
  )
}





