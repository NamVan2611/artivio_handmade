export default function Footer() {
  return (
    <footer className="border-t border-gray-200 dark:border-gray-700 mt-10 py-10 text-sm">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <h3 className="font-bold text-base mb-2">Handmade Crafts</h3>
          <p className="text-gray-600 dark:text-gray-400">Vẻ đẹp từ đôi tay nghệ nhân.</p>
        </div>
        <div>
          <h3 className="font-bold text-base mb-2">Liên kết</h3>
          <ul className="space-y-2 text-gray-600 dark:text-gray-400">
            <li><a className="hover:text-primary transition-colors" href="#">Chính sách đổi trả</a></li>
            <li><a className="hover:text-primary transition-colors" href="#">Câu hỏi thường gặp</a></li>
            <li><a className="hover:text-primary transition-colors" href="#">Chính sách bảo mật</a></li>
          </ul>
        </div>
        <div>
          <h3 className="font-bold text-base mb-2">Liên hệ</h3>
          <ul className="space-y-2 text-gray-600 dark:text-gray-400">
            <li>Email: contact@handmade.vn</li>
            <li>Phone: 0123 456 789</li>
          </ul>
        </div>
        <div>
          <h3 className="font-bold text-base mb-2">Theo dõi chúng tôi</h3>
          <div className="flex space-x-4 text-gray-600 dark:text-gray-400">
            <a className="hover:text-primary transition-colors" href="#">Facebook</a>
            <a className="hover:text-primary transition-colors" href="#">Instagram</a>
            <a className="hover:text-primary transition-colors" href="#">Pinterest</a>
          </div>
        </div>
      </div>
      <div className="text-center text-gray-500 dark:text-gray-500 mt-10 pt-6 border-t border-gray-200 dark:border-gray-700">
        © 2024 Handmade Crafts. All rights reserved.
      </div>
    </footer>
  );
}





