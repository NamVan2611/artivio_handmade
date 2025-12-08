"use client";

import API from '@/services/api'
import Link from 'next/link'
import { useState, useEffect } from 'react'

function HomePageContent() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProducts() {
      try {
        const res = await API.get('/products', { params: { page: 0, size: 8 } });
        setProducts(res.data?.content || []);
      } catch {
        setProducts([]);
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
  }, []);

  return (
    <main className="container" style={{padding: '3rem 0'}}>
      {/* HERO */}
      <section className="hero">
        <div>
          <h1 style={{fontSize: '32px', fontWeight: 800, lineHeight: 1.3}}>
            Đồ thủ công độc đáo, đặt theo yêu cầu
          </h1>
          <p style={{margin: '1rem 0', color: '#555'}}>
            Sản phẩm thủ công tay làm, chất liệu tinh tế, thiết kế riêng theo ý bạn.
          </p>
          <div style={{margin: '1.5rem 0', display: 'flex', gap: '1rem'}}>
            <Link href="/products" style={{padding: '.8rem 1.5rem', background: '#0f172a', color: 'white', borderRadius: '9999px'}}>Mua ngay</Link>
            <Link href="/products" style={{padding: '.8rem 1.5rem', border: '1px solid #ccc', borderRadius: '9999px'}}>Xem danh mục</Link>
          </div>
          <div className="grid" style={{gridTemplateColumns: 'repeat(3,1fr)', gap: '1rem'}}>
            <div className="text-center">
              <div className="font-bold">1000+</div><div>Sản phẩm</div>
            </div>
            <div className="text-center">
              <div className="font-bold">500+</div><div>Khách hàng</div>
            </div>
            <div className="text-center">
              <div className="font-bold">10 năm</div><div>Kinh nghiệm</div>
            </div>
          </div>
        </div>
        <div className="hero-img-wrapper">
          <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBkRifXIpfBO7ywgSVmgCuS_vGY0w3T-sFArnmuP55lXK4wRgBWyrRkE0P2jj2lxK-kFrRgh-GbngBrd1rzkzbrw4eocCFPdZI4cO71fFohw_B6TgzHkGSgo8NX0ooBVr_tebwVT-cbyChpndAovvAvVarBfE7FDWto36Vpl9kApVVk5oPsRubS4JM8BFisy2XMUfo8YWCgou-WibYv959aJv9N4f0bhQKhWhfb7mOvNSrm3MVUtNTMC20-A8rPoBr7NjjO4x_9qw" alt="Handmade products" />
        </div>
      </section>

      {/* CATEGORIES */}
      <section style={{marginTop: '3rem'}}>
        <h2 className="font-bold" style={{fontSize: '26px', color: '#111'}}>Danh mục nổi bật</h2>
        <div style={{width: '60px', height: '4px', background: 'linear-gradient(to right, orange, gold)', borderRadius: '4px', marginTop: '5px'}}></div>
        <div className="grid" style={{marginTop: '2rem', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem'}}>
          <div className="category-card">
            <div style={{fontSize: '2rem', marginBottom: '0.5rem'}}>🕰️</div>
            <div>Đồng hồ</div>
          </div>
          <div className="category-card">
            <div style={{fontSize: '2rem', marginBottom: '0.5rem'}}>🌹</div>
            <div>Hoa vĩnh cửu</div>
          </div>
          <div className="category-card">
            <div style={{fontSize: '2rem', marginBottom: '0.5rem'}}>🎁</div>
            <div>Quà tặng</div>
          </div>
          <div className="category-card">
            <div style={{fontSize: '2rem', marginBottom: '0.5rem'}}>💌</div>
            <div>Thiệp handmade</div>
          </div>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section style={{marginTop: '3rem'}}>
        <div className="flex" style={{justifyContent: 'space-between'}}>
          <h2 className="font-semibold">Sản phẩm nổi bật</h2>
          <Link href="/products">Xem tất cả →</Link>
        </div>
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-4 border-gray-200 border-t-primary"></div>
          </div>
        ) : (
          <div className="grid" style={{gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginTop: '1.5rem'}}>
              {products.slice(0, 4).map((p: any) => (
              <div key={p.id} className="product-card">
                <Link href={`/product/${p.id}`}>
                  <img src={p.imageUrl || 'https://picsum.photos/600'} alt={p.name} />
                </Link>
                <div style={{padding: '1rem'}}>
                  <div className="font-medium">{p.name}</div>
                  <div style={{fontSize: '14px', color: '#666', marginTop: '4px'}}>
                    {p.description || 'Mô tả sản phẩm...'}
                  </div>
                  <div style={{marginTop: '10px', fontWeight: 600}}>₫{Number(p.price).toLocaleString()}</div>
                </div>
              </div>
              ))}
          </div>
        )}
      </section>

      {/* HOW IT WORKS */}
      <section style={{marginTop: '3rem', background: '#fff7cc', padding: '2rem', borderRadius: '1rem'}}>
        <h3 className="font-semibold" style={{marginBottom: '1rem'}}>Cách đặt hàng</h3>
        <div className="grid" style={{gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem'}}>
          <div className="how-item">
            <div style={{fontSize: '2rem', fontWeight: 'bold', minWidth: '2rem'}}>1</div>
            <div>
              <div className="font-medium">Chọn sản phẩm</div>
              <div style={{fontSize: '14px', color: '#666'}}>Duyệt danh mục</div>
            </div>
          </div>
          <div className="how-item">
            <div style={{fontSize: '2rem', fontWeight: 'bold', minWidth: '2rem'}}>2</div>
            <div>
              <div className="font-medium">Gửi yêu cầu</div>
              <div style={{fontSize: '14px', color: '#666'}}>Mô tả kích thước</div>
            </div>
              </div>
          <div className="how-item">
            <div style={{fontSize: '2rem', fontWeight: 'bold', minWidth: '2rem'}}>3</div>
            <div>
              <div className="font-medium">Theo dõi & nhận hàng</div>
              <div style={{fontSize: '14px', color: '#666'}}>Kiểm tra tiến độ</div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default function HomePage() {
  return (
      <HomePageContent />
  );
}





