import { useState } from 'react'
import './App.css'

function HeroSection() {
  return (
    <div className="hero-section">
      <div className="hero-content">
        <h1>Cari Gadget Impian,<br />Tanpa Bikin Dompet Jeritan.</h1>
        <p>
          Platform pemantau harga elektronik #1 di Purwokerto. 
          Bandingkan harga dari Tokopedia, Shopee, hingga Lazada dalam satu klik.
        </p>
        <a href="#product-list" className="btn-cta">
          Mulai Pantau ↓
        </a>
      </div>
      <div className="hero-image">
        <span role="img" aria-label="rocket">🚀</span>
      </div>
    </div>
  );
}

function Header() {
  return (
    <div className="title">
      <h1>Price Tracker 🛒</h1>
      <p>Pantau Harga Elektronik Favoritmu</p>
    </div>
  );
}

function ProductCard(props) {
  const handleCekToko = () => {
    window.open(`https://www.google.com/search?q=jual+${props.nama}+di+${props.platform}`, '_blank');
  }

  return (
    <div className="card">
      <div className={`platform-badge ${props.platform.toLowerCase()}`}>
        {props.platform}
      </div>

      <h2>{props.nama}</h2>
      
      <p className="price-tag">
        Rp {Number(props.harga).toLocaleString('id-ID')}
      </p>

      <div className="card-actions">
        <button className="btn-visit" onClick={handleCekToko}>
          Cek Barang ↗
        </button>
      </div>
    </div>
  )
}

function App() {
  const [showForm, setShowForm] = useState(false);

  const [input, setInput] = useState({
    nama: "",
    harga: "",
    platform: ""
  });

  const item = [
    { nama: "Mouse Logitech G304", harga: 450000, platform: "Tokopedia" },
    { nama: "Monitor LG 24 Inch", harga: 1350000, platform: "Shopee" },
    { nama: "SSD Samsung 1TB", harga: 900000, platform: "Lazada" },
    { nama: "Keyboard Mechanical", harga: 350000, platform: "Tokopedia" },
    { nama: "Headset Razer", harga: 850000, platform: "Blibli" },
    { nama: "Mouse Logitech", harga: 250000, platform: "Shopee" },
  ];
console.log(input);

  return (
    <>
      <HeroSection />
      <Header />
      
      <div className="action-bar">
        <button className="btn-add" onClick={() => setShowForm(true)}>
          + Tambah Barang
        </button>
      </div>

      <div className="card-container">
        {item.map((value) => {
          return (
            <ProductCard
              nama={value.nama}
              harga={value.harga}
              platform={value.platform} 
            />
          )
        })}
      </div>

      {showForm && (
        <div className="modal-overlay">
          <form>
            <h3>Tambah Barang Baru</h3>
            
            <h5>Nama Produk:</h5>
            <input 
              type="text" 
              placeholder='Contoh: RTX 4060' 
              value={input.nama}
              onChange={(x) => setInput({ ...input, nama: x.target.value })} 
            />

            <h5>Harga (Rp):</h5>
            <input 
              type="number" 
              placeholder='Contoh: 5000000' 
              value={input.harga}
              onChange={(x) => setInput({ ...input, harga: x.target.value })} 
            />

            <h5>Platform Toko:</h5>
            <select 
              value={input.platform}
              onChange={(x) => setInput({ ...input, platform: x.target.value })}
            >
              <option value="">--Pilih Marketplace--</option>
              <option value="Tokopedia">Tokopedia</option>
              <option value="Shopee">Shopee</option>
              <option value="Lazada">Lazada</option>
              <option value="Blibli">Blibli</option>
              <option value="Tiktok Shop">Tiktok Shop</option>
            </select>

            <div className="modal-button">
              <button className="btn-add btn-cancel" type="button" onClick={() => setShowForm(false)}>
                Batal
              </button>
              <button className="btn-add" type="submit">
                Simpan
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  )
}

export default App