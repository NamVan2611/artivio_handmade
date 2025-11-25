import Link from 'next/link';

type Props = {
  id: number;
  name: string;
  price: number;
  imageUrl?: string;
}

export default function ProductCard({ id, name, price, imageUrl }: Props) {
  return (
    <div className="flex h-full w-60 flex-col gap-4 rounded-lg bg-white dark:bg-gray-800 shadow-[0_2px_8px_rgba(0,0,0,0.05)]">
      <Link href={`/product/${id}`}>
        <div className="w-full bg-center bg-no-repeat aspect-square bg-cover rounded-t-lg" style={{ backgroundImage: `url(${imageUrl || 'https://picsum.photos/600'})` }}></div>
      </Link>
      <div className="flex flex-col flex-1 justify-between p-4 pt-0 gap-4">
        <div>
          <p className="text-base font-medium leading-normal">{name}</p>
          <p className="text-[#897561] dark:text-gray-400 text-sm font-normal leading-normal">₫{price.toLocaleString()}</p>
        </div>
        <Link 
          href={`/product/${id}`}
          className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-primary/20 dark:bg-primary/30 text-[#181411] dark:text-gray-200 text-sm font-bold leading-normal tracking-[0.015em] hover:bg-primary/40 dark:hover:bg-primary/50 transition-colors"
        >
          <span className="truncate">Xem chi tiết</span>
        </Link>
      </div>
    </div>
  )
}





