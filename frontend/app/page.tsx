"use client";

import Banner from '@/components/Banner'
import AuthGuard from '@/components/AuthGuard'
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
    <>
      <Banner />
      
      {/* Featured Products Section */}
      <div className="mt-10">
        <h2 className="text-[#181411] dark:text-gray-200 text-[22px] font-bold leading-tight tracking-[-0.015em] px-4 pb-3 pt-5">Sản phẩm được yêu thích nhất</h2>
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-4 border-gray-200 dark:border-gray-700 border-t-primary"></div>
          </div>
        ) : (
          <div className="flex overflow-x-auto [-ms-scrollbar-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden pb-4">
            <div className="flex items-stretch p-4 gap-4">
              {products.slice(0, 4).map((p: any) => (
              <div key={p.id} className="flex h-full w-60 flex-col gap-4 rounded-lg bg-white dark:bg-gray-800 shadow-[0_2px_8px_rgba(0,0,0,0.05)]">
                <Link href={`/product/${p.id}`}>
                  <div className="w-full bg-center bg-no-repeat aspect-square bg-cover rounded-t-lg" style={{ backgroundImage: `url(${p.imageUrl || 'https://picsum.photos/600'})` }}></div>
                </Link>
                <div className="flex flex-col flex-1 justify-between p-4 pt-0 gap-4">
                  <div>
                    <p className="text-base font-medium leading-normal">{p.name}</p>
                    <p className="text-[#897561] dark:text-gray-400 text-sm font-normal leading-normal">₫{Number(p.price).toLocaleString()}</p>
                  </div>
                  <Link 
                    href={`/product/${p.id}`}
                    className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-primary/20 dark:bg-primary/30 text-[#181411] dark:text-gray-200 text-sm font-bold leading-normal tracking-[0.015em] hover:bg-primary/40 dark:hover:bg-primary/50 transition-colors"
                  >
                    <span className="truncate">Xem chi tiết</span>
                  </Link>
                </div>
              </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Feature Section / Brand Story */}
      <div className="flex flex-col gap-10 px-4 py-10 @container">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div className="flex flex-col gap-6 order-2 md:order-1">
            <div className="flex flex-col gap-4">
              <h1 className="text-[#181411] dark:text-gray-200 tracking-light text-[32px] font-bold leading-tight @[480px]:text-4xl">Tâm huyết trong từng sản phẩm</h1>
              <p className="text-base font-normal leading-normal max-w-lg">Mỗi tác phẩm của chúng tôi không chỉ là một món đồ, mà còn là kết tinh của niềm đam mê, sự tỉ mỉ và câu chuyện của người nghệ nhân. Chúng tôi tin vào vẻ đẹp của những điều không hoàn hảo và giá trị bền vững theo thời gian.</p>
            </div>
            <Link 
              href="/custom-request"
              className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 @[480px]:h-12 @[480px]:px-5 bg-primary text-[#181411] text-sm font-bold leading-normal tracking-[0.015em] @[480px]:text-base w-fit hover:opacity-90 transition-opacity"
            >
              <span className="truncate">Tìm hiểu thêm</span>
            </Link>
          </div>
          <div className="order-1 md:order-2">
            <div className="w-full bg-center bg-no-repeat aspect-square bg-cover rounded-xl" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBkRifXIpfBO7ywgSVmgCuS_vGY0w3T-sFArnmuP55lXK4wRgBWyrRkE0P2jj2lxK-kFrRgh-GbngBrd1rzkzbrw4eocCFPdZI4cO71fFohw_B6TgzHkGSgo8NX0ooBVr_tebwVT-cbyChpndAovvAvVarBfE7FDWto36Vpl9kApVVk5oPsRubS4JM8BFisy2XMUfo8YWCgou-WibYv959aJv9N4f0bhQKhWhfb7mOvNSrm3MVUtNTMC20-A8rPoBr7NjjO4x_9qw")' }}></div>
          </div>
        </div>
      </div>

      {/* Testimonials Section */}
      <div className="bg-primary/10 dark:bg-primary/20 rounded-xl px-4 py-10 my-10">
        <div className="max-w-3xl mx-auto text-center flex flex-col items-center">
          <h2 className="text-3xl font-bold mb-8">Khách hàng nói gì về chúng tôi</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-background-light dark:bg-background-dark p-6 rounded-lg shadow-sm text-left">
              <div className="flex items-center mb-4">
                <span className="material-symbols-outlined text-primary">star</span>
                <span className="material-symbols-outlined text-primary">star</span>
                <span className="material-symbols-outlined text-primary">star</span>
                <span className="material-symbols-outlined text-primary">star</span>
                <span className="material-symbols-outlined text-primary">star</span>
              </div>
              <blockquote className="italic text-gray-700 dark:text-gray-300">"Sản phẩm thật sự tinh xảo và độc đáo. Mình rất hài lòng với chất lượng và cách đóng gói cẩn thận. Chắc chắn sẽ quay lại mua hàng."</blockquote>
              <p className="mt-4 font-bold">- Lan Anh</p>
            </div>
            <div className="bg-background-light dark:bg-background-dark p-6 rounded-lg shadow-sm text-left">
              <div className="flex items-center mb-4">
                <span className="material-symbols-outlined text-primary">star</span>
                <span className="material-symbols-outlined text-primary">star</span>
                <span className="material-symbols-outlined text-primary">star</span>
                <span className="material-symbols-outlined text-primary">star</span>
                <span className="material-symbols-outlined text-primary">star</span>
              </div>
              <blockquote className="italic text-gray-700 dark:text-gray-300">"Chiếc khăn lụa tôi mua làm quà thật tuyệt vời. Màu sắc và chất liệu vượt xa mong đợi. Dịch vụ khách hàng cũng rất nhiệt tình."</blockquote>
              <p className="mt-4 font-bold">- Minh Tuấn</p>
            </div>
          </div>
        </div>
      </div>

      {/* Final CTA Block */}
      <div className="bg-primary text-center p-10 my-10 rounded-xl">
        <h2 className="text-3xl font-bold text-[#181411] mb-2">Nhận ưu đãi độc quyền</h2>
        <p className="text-[#181411] mb-6">Đăng ký để nhận thông tin về sản phẩm mới và các chương trình khuyến mãi đặc biệt!</p>
        <div className="flex flex-col sm:flex-row gap-2 justify-center max-w-md mx-auto">
          <input className="flex-grow rounded-lg border-none focus:ring-2 focus:ring-[#181411]/50 bg-white/80 placeholder:text-gray-500 px-4 py-2" placeholder="Nhập email của bạn" type="email" />
          <button className="bg-[#181411] text-white font-bold py-2 px-6 rounded-lg hover:bg-black transition-colors">Đăng ký ngay</button>
        </div>
      </div>
    </>
  );
}

export default function HomePage() {
  return (
    <AuthGuard>
      <HomePageContent />
    </AuthGuard>
  );
}





