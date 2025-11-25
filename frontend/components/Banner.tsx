import Link from 'next/link';

export default function Banner() {
  return (
    <div className="mt-5">
      <div className="@container">
        <div className="@[480px]:p-0">
          <div 
            className="flex min-h-[480px] flex-col gap-6 bg-cover bg-center bg-no-repeat @[480px]:gap-8 @[480px]:rounded-xl items-center justify-center p-4" 
            data-alt="A warmly lit workshop with various handmade ceramic pots on shelves." 
            style={{
              backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.2) 0%, rgba(0, 0, 0, 0.5) 100%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuAf4bliLtdeUcL7Aq4zn8AnLNmS_ZQMLqC13ZxzKCdmwwJlB3Km3Jm4xXS5o39ZvdqyJ-qkrjGA1zIhWKtW7VEuZ8il-w8kCstOIP67vFh0Pe2VwKkJlhrlQnS-X2gPU8e-0QwJjni6YI9CXzDJAZTkv-VkwDnCPqp7ENTXN5LBjLTnUYrgDEQvn9C84VI00exnM_0p5CJC3ckKH4jSBBQXxP1-oRCTiSpLIksENvrlXSlFRd2ovXSkNTttBfGiIIAbT4y5XAZExQ")'
            }}
          >
            <div className="flex flex-col gap-2 text-center max-w-2xl">
              <h1 className="text-white text-4xl font-black leading-tight tracking-[-0.033em] @[480px]:text-5xl">
                Nơi mỗi sản phẩm kể một câu chuyện
              </h1>
              <h2 className="text-white text-sm font-normal leading-normal @[480px]:text-base">
                Khám phá vẻ đẹp tinh xảo được tạo nên từ đôi tay của những nghệ nhân tài hoa.
              </h2>
            </div>
            <Link 
              href="/products"
              className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 @[480px]:h-12 @[480px]:px-5 bg-primary text-[#181411] text-sm font-bold leading-normal tracking-[0.015em] @[480px]:text-base hover:opacity-90 transition-opacity"
            >
              <span className="truncate">Khám phá Bộ sưu tập</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}





