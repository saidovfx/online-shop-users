import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Logo from '../images/shop.webp'
import { List } from "lucide-react";
export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [showCategories, setShowCategories] = useState(false);

  useEffect(() => {
    fetch(`${import.meta.env.VITE_URL}/products.json`)
      .then(res => res.json())
      .then(data => {
        const arr = data ? Object.entries(data).map(([id, value]) => ({ id, ...value })) : [];
        setProducts(arr);
      });

    fetch(`${import.meta.env.VITE_URL}/categories.json`)
      .then(res => res.json())
      .then(data => {
        const arr = data ? Object.entries(data).map(([id, value]) => ({ id, ...value })) : [];
        setCategories(arr);
      });
  }, []);

  const filteredProducts = products.filter(p => {
    return (
      (!selectedCategory || p.category === selectedCategory) &&
      (!search || p.name.toLowerCase().includes(search.toLowerCase()))
    );
  });

  return (
    <div className="max-w-7xl mx-auto p-4">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-2">
          <img src={Logo} alt="Logo" className="w-12 h-12 rounded-[500px]"/>
          <h1 className="text-3xl font-bold">Магазин</h1>
        </div>

        <input
          type="text"
          placeholder="Поиск товара..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border p-3 rounded w-full sm:w-64 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
<div className="mb-4 flex justify-end">
  <button
    onClick={() => setShowCategories(true)}
    className="btn btn-outline flex items-center gap-2"
  >
    <List size={18} />
    Категории
  </button>
</div>

      {showCategories && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-50 flex">
          <div className="bg-white w-64 p-4 h-full shadow-lg">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold">Категории</h2>
              <button onClick={() => setShowCategories(false)} className="text-gray-500">✕</button>
            </div>
            <button
              onClick={() => { setSelectedCategory(""); setShowCategories(false); }}
              className={`px-3 py-2 w-full text-left rounded mb-2 ${selectedCategory === "" ? "bg-blue-500 text-white" : "bg-gray-700 text-black"}`}
            >
              Все категории
            </button>
            {categories.map(cat => (
              <button
                key={cat.id}
                onClick={() => { setSelectedCategory(cat.name); setShowCategories(false); }}
                className={`px-3 py-2 w-full text-left rounded mb-2 ${selectedCategory === cat.name ? "bg-blue-500 text-white" : "bg-gray-500"}`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredProducts.map(product => (
          <Link
            key={product.id}
            to={`/product/${product.id}`}
            className="border rounded-lg overflow-hidden shadow hover:shadow-lg transition bg-white flex flex-col"
          >
            <div className="relative w-full h-48">
              <img
                src={product.images?.[0]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              {product.endStatus && (
                <span className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 text-xs rounded">Товар закончился</span>
              )}
            </div>
            <div className="p-3 flex-1 flex flex-col justify-between">
              <h2 className="font-semibold text-lg mb-1 text-black">{product.name}</h2>
              <p className="text-gray-700 font-medium mb-2">💰 {product.price} сум</p>
              <p className="text-gray-600 text-sm line-clamp-3">{product.bio}</p>
            </div>
          </Link>
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <p className="text-center mt-100 text-gray-500">Товары не найдены</p>
      )}
    </div>
  );
}
0