// src/components/ItemCard.jsx
import { Link } from "react-router-dom";

export default function ItemCard({ item, favorites, cart }) {
  const handleFavorite = (e) => {
    e.preventDefault(); // 親の<Link>による画面遷移を止める
    if (favorites.has(item.id)) {
      favorites.remove(item.id);
    } else {
      favorites.add(item.id);
    }
  };

  const handleAddToCart = (e) => {
    e.preventDefault();
    cart.add(item.id);
  };

  // statusが"soldout"、または isSoldOutがtrue、または 在庫(stock)が0 の場合にSOLD OUTとする
  const isSoldOut =
    item.status === "soldout" ||
    item.status === "soldOut" ||
    item.isSoldOut === true ||
    item.stock === 0;

  return (
    <Link to={`/items/${item.id}`} className="item-card">
      <div
        className={
          isSoldOut
            ? "item-card__image item-card__image--soldout"
            : "item-card__image"
        }
      >
        <img src={item.image} alt={item.name} />
        {isSoldOut && <span className="item-card__soldout">SOLD OUT</span>}
      </div>
      <h3 className="item-card__name">{item.name}</h3>
      <p className="item-card__price">
        ¥{item.price ? item.price.toLocaleString() : 0}
      </p>
    </Link>
  );
}