import Link from "next/link";

type Props = {
  id: number;
  name: string;
  price: number;
  imageUrl?: string;
};

export default function ProductCard({ id, name, price, imageUrl }: Props) {
  return (
    <div className="flex flex-col bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
      <Link href={`/product/${id}`}>
        <div
          className="w-full aspect-square bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url(${imageUrl || "https://picsum.photos/600"})`,
          }}
        ></div>
      </Link>

      <div className="flex flex-col flex-1 justify-between p-4 gap-3">
        <div>
          <p className="text-base font-medium line-clamp-2">{name}</p>
          <p className="text-[#897561] dark:text-gray-400 text-sm mt-1">
            ₫{price.toLocaleString()}
          </p>
        </div>

        <Link
          href={`/product/${id}`}
          className="h-10 flex items-center justify-center rounded-lg 
                     bg-primary/20 hover:bg-primary/40 dark:bg-primary/30 
                     dark:hover:bg-primary/50 transition font-bold text-sm"
        >
          Xem chi tiết
        </Link>
      </div>
    </div>
  );
}
