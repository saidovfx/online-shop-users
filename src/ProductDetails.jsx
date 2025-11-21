import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [mainImage, setMainImage] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState("");
  const [userBio, setUserBio] = useState("");

  useEffect(() => {
    fetch(`${import.meta.env.VITE_URL}/products/${id}.json`)
      .then((res) => res.json())
      .then((data) => {
        setProduct(data);
        setMainImage(data.images?.[0] || "");
        setSelectedColor(data.colors?.[0] || "");
      });
  }, [id]);

  const handleOrder = () => {
    if (!product) return;

    const message = `Здравствуйте! Хочу заказать:
Название: ${product.name}
Цена: ${product.price}
Количество: ${quantity}
Цвет: ${selectedColor}
Изображение: ${mainImage}
Комментарий: ${userBio}`;

    const phone = import.meta.env.VITE_ADMIN_NUMBER;

    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
  };

  if (!product)
    return <p className="text-center mt-10">Загрузка...</p>;

  return (
    <div className="bg-white min-h-screen p-4 max-w-6xl mx-auto flex flex-col lg:flex-row gap-6">

      <div className="flex-1">
        <img
          src={mainImage}
          alt={product.name}
          className="w-full h-96 object-cover rounded-lg mb-4 shadow-lg"
        />

        <div className="flex gap-2 overflow-x-auto">
          {product.images?.map((img, idx) => (
            <img
              key={idx}
              src={img}
              className={`w-24 h-24 object-cover rounded cursor-pointer border-2 transition-all ${
                mainImage === img
                  ? "border-blue-500 scale-105"
                  : "border-gray-300"
              }`}
              onClick={() => setMainImage(img)}
            />
          ))}
        </div>
      </div>

      <div className="flex-1 flex flex-col gap-4 bg-white p-3 rounded-lg">

        <button
          onClick={() => navigate(-1)}
          className="border border-gray-400 hover:border-black transition px-4 py-2 rounded-md flex items-center gap-2 w-32 text-bal"
        >
          <ArrowLeft size={18} />
          Назад
        </button>

        <h2 className="text-3xl font-bold text-gray-900">{product.name}</h2>
        <p className="text-2xl font-semibold text-green-600">
          💰 {product.price} сум
        </p>
        <p className="text-gray-700 leading-relaxed">{product.desc}</p>

        {product.colors && (
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-medium text-gray-900">Цвет:</span>
            {product.colors.map((color) => (
              <button
                key={color}
                onClick={() => setSelectedColor(color)}
                className={`px-3 py-1 rounded border text-sm transition ${
                  selectedColor === color
                    ? "bg-blue-100 border-blue-500 text-blue-600"
                    : "border-gray-300"
                }`}
              >
                {color}
              </button>
            ))}
          </div>
        )}

        <div className="flex items-center gap-2">
          <span className="font-medium text-gray-900">Количество:</span>
          <input
            type="number"
            min={1}
            value={quantity}
            onChange={(e) => setQuantity(Number(e.target.value))}
            className="border rounded p-2 w-20 text-center"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className="font-medium text-gray-900">✍️ Комментарий:</label>
          <textarea
            placeholder="Например: нужен для подарка..."
            value={userBio}
            onChange={(e) => setUserBio(e.target.value)}
            className="border rounded p-3 h-24 resize-none focus:ring-2 focus:ring-blue-400 outline-none"
          />
        </div>

        <button
          onClick={handleOrder}
          disabled={product.endStatus}
          className={`bg-green-600 text-white py-3 rounded-lg shadow-md hover:bg-green-700 transition w-full text-lg ${
            product.endStatus ? "opacity-50 cursor-not-allowed" : ""
          }`}
        >
          {product.endStatus
            ? "Товар закончился"
            : "Заказать через WhatsApp"}
        </button>

        <div className="mt-5 border-t pt-4">
          <h3 className="font-semibold text-lg text-gray-900">
            📍 Наш магазин:
          </h3>
          <p className="text-gray-700">Гулакандоз Центр (мағозин Истиқлолнинг ёнида)</p>
          <p className="text-gray-700">📞 +992918821299</p>

          <button
            onClick={handleOrder}
            className="border border-green-600 text-green-700 hover:bg-green-600 hover:text-white transition py-2 rounded-lg mt-3 w-full"
          >
            Связаться через WhatsApp
          </button>
        </div>
      </div>
    </div>
  );
}
