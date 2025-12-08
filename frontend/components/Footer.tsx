export default function Footer() {
  return (
    <footer>
      <div className="container" style={{padding: '2rem 0', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem'}}>
        <div>
          <div className="font-semibold">ARTIVIO Handmade</div>
          <p style={{fontSize: '14px', color: '#666', marginTop: '.5rem'}}>Sản phẩm thủ công độc đáo.</p>
        </div>
        <div>
          <div className="font-medium">Thông tin</div>
          <ul style={{marginTop: '.5rem', fontSize: '14px', color: '#444', lineHeight: 1.8, listStyle: 'none'}}>
            <li>Về chúng tôi</li>
            <li>Chính sách</li>
            <li>Liên hệ</li>
          </ul>
        </div>
        <div>
          <div className="font-medium">Hỗ trợ</div>
          <ul style={{marginTop: '.5rem', fontSize: '14px', color: '#444', lineHeight: 1.8, listStyle: 'none'}}>
            <li>Hướng dẫn mua hàng</li>
            <li>Theo dõi đơn hàng</li>
          </ul>
        </div>
        <div>
          <div className="font-medium">Theo dõi</div>
          <div style={{marginTop: '.5rem', display: 'flex', gap: '1rem', fontSize: '14px'}}>
            <a href="#" style={{color: '#444'}}>Facebook</a>
            <a href="#" style={{color: '#444'}}>Instagram</a>
          </div>
        </div>
      </div>
      <div style={{textAlign: 'center', padding: '1rem 0', borderTop: '1px solid #eee', fontSize: '12px', color: '#666'}}>
        © 2025 ARTIVIO — All rights reserved.
      </div>
    </footer>
  );
}





