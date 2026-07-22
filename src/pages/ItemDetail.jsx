import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase.js";

export default function ItemDetail({ favorites, cart }) {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);

  // 数量を管理するstate（初期値: 1）
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    getDocs(collection(db, "items")).then((snapshot) => {
      const data = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      const found = data.find((i) => i.id === id);
      setItem(found ?? null);
      setLoading(false);
    });
  }, [id]);

  // 数量のプラス・マイナス処理
  const handleDecrease = () => {
    if (quantity > 1) {
      setQuantity((prev) => prev - 1);
    }
  };

  const handleIncrease = () => {
    setQuantity((prev) => prev + 1);
  };

  // お気に入り登録・解除
  const handleFavorite = () => {
    if (!favorites) return;
    if (favorites.has(item.id)) {
      favorites.remove(item.id);
    } else {
      favorites.add(item.id);
    }
  };

  // カート追加処理
  const handleAddToCart = () => {
    if (!cart) return;
    if (cart.addWithQuantity) {
      cart.addWithQuantity(item.id, quantity);
    } else {
      for (let i = 0; i < quantity; i++) {
        cart.add(item.id);
      }
    }
  };

  if (loading) {
    return <p className="loading">読み込み中...</p>;
  }

  if (!item) {
    return (
      <div className="item-detail item-detail--notfound">
        <p>アイテムが見つかりません。</p>
        <Link to="/" className="item-detail__back">
          ← 一覧へ戻る
        </Link>
      </div>
    );
  }

  return (
    <div className="item-detail">
      <Link to="/" className="item-detail__back">
        ← 一覧へ戻る
      </Link>
      <div className="item-detail__image">
        <img src={item.image} alt={item.name} />
        {item.status === 'soldout' && <span className="item-detail__badge">soldout</span>}
      </div>
      <div className="item-detail__body">
        <p className="item-detail__category">{item.category}</p>
        <h2 className="item-detail__name">{item.name}</h2>
        <p className="item-detail__price">¥{item.price.toLocaleString()}</p>
        <p className="item-detail__description">{item.description}</p>
        <dl className="item-detail__specs">
          <div className="item-detail__spec">
            <dt>品番</dt>
            <dd>{item.code}</dd>
          </div>
          <div className="item-detail__spec">
            <dt>カラー</dt>
            <dd>{item.color}</dd>
          </div>
          <div className="item-detail__spec">
            <dt>サイズ</dt>
            <dd>{item.size}</dd>
          </div>
        </dl>

        {/* アクションエリア */}
        <div className="item-detail__actions">
          {/* 上段：数量選択 ＋ 横並びのお気に入りボタン */}
          <div className="item-detail__row">
            <div className="item-detail__quantity">
              <button
                type="button"
                className="item-detail__quantity-btn"
                onClick={handleDecrease}
                disabled={quantity <= 1 || item.status === 'soldout'}
              >
                -
              </button>
              <span className="item-detail__quantity-val">{quantity}</span>
              <button
                type="button"
                className="item-detail__quantity-btn"
                onClick={handleIncrease}
                disabled={item.status === 'soldout'}
              >
                +
              </button>
            </div>

            {/* 横に配置した枠線つきお気に入りボタン */}
            {favorites && (
              <button
                type="button"
                className={
                  favorites.has(item.id)
                    ? "item-detail__fav-btn is-active"
                    : "item-detail__fav-btn"
                }
                onClick={handleFavorite}
                aria-label="お気に入りに追加"
              >
                ♥
              </button>
            )}
          </div>

          {/* 下段：カートに追加ボタン */}
          <button
            type="button"
            className="item-detail__cart-btn"
            onClick={handleAddToCart}
            disabled={item.status === 'soldout'}
          >
            カートに追加
          </button>
        </div>

      </div>
    </div>
  );
}