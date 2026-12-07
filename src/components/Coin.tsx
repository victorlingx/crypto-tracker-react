import { Link } from "react-router-dom";
import type { CoinInterface } from "../interfaces/CoinInterface";
import { useState } from "react";

interface CoinProps extends CoinInterface {
  onRemoveFavorite?: (id: string) => void;
}

function Coin({
  id,
  name,
  current_price,
  image,
  price_change_percentage_24h,
  onRemoveFavorite,
}: CoinProps) {
  const [isFavorite, setIsFavorite] = useState<boolean>(() => {
    const favorites = JSON.parse(localStorage.getItem("favorites") || "[]");
    return favorites.includes(id);
  });

  function handleFavorite() {
    const favorites: string[] = JSON.parse(
      localStorage.getItem("favorites") || "[]",
    );

    if (isFavorite) {
      const newFavorites = favorites.filter((favId: string) => favId !== id);
      localStorage.setItem("favorites", JSON.stringify(newFavorites));
      onRemoveFavorite?.(id);
    } else if (!favorites.includes(id)) {
      localStorage.setItem("favorites", JSON.stringify([...favorites, id]));
    }

    setIsFavorite(!isFavorite);
  }

  const isPositive = (price_change_percentage_24h ?? 0) >= 0;

  return (
    <tr className="border-b border-slate-100 hover:bg-slate-50 transition-colors duration-200">
      <td className="px-6 py-5 text-sm text-slate-400 font-medium">{id}</td>

      <td className="px-6 py-5">
        <Link
          to={`/coin/${id}`}
          className="group inline-flex items-center gap-3"
        >
          <img
            src={image}
            alt={name}
            className="w-9 h-9 shrink-0 rounded-full object-contain"
          />
          <span className="font-semibold text-slate-800 group-hover:text-slate-950 group-hover:underline">
            {name}
          </span>
        </Link>
      </td>

      <td className="px-6 py-5 text-sm font-semibold text-slate-800">
        ${current_price?.toLocaleString("en-US")}
      </td>

      <td className="px-6 py-5">
        <span
          className={`inline-flex px-3 py-1 rounded-full text-xs font-semibold ${
            isPositive
              ? "bg-emerald-50 text-emerald-600"
              : "bg-red-50 text-red-500"
          }`}
        >
          {isPositive ? "+" : ""}
          {price_change_percentage_24h?.toFixed(2)}%
        </span>
      </td>

      <td className="px-6 py-5 text-right">
        <button
          type="button"
          onClick={handleFavorite}
          aria-pressed={isFavorite}
          aria-label={
            isFavorite
              ? `Quitar ${name} de favoritos`
              : `Agregar ${name} a favoritos`
          }
          title={isFavorite ? "Quitar de favoritos" : "Agregar a favoritos"}
          className={`cursor-pointer text-2xl leading-none transition-colors duration-200 ${
            isFavorite
              ? "text-yellow-400 hover:text-yellow-500"
              : "text-slate-300 hover:text-yellow-400"
          }`}
        >
          {isFavorite ? "★" : "☆"}
        </button>
      </td>
    </tr>
  );
}

export default Coin;
