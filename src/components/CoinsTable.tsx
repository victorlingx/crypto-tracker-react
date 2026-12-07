import type { CoinInterface } from "../interfaces/CoinInterface";
import Coin from "./Coin";

interface CoinTableProps {
  coins: CoinInterface[];
  onRemoveFavorite?: (id: string) => void;
}

function CoinsTable({ coins, onRemoveFavorite }: CoinTableProps) {
  return (
    <div className="w-full overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
      <table className="w-full min-w-[750px] text-left">
        <thead>
          <tr className="bg-slate-50 border-b border-slate-200">
            <th className="px-6 py-5 text-xs font-bold uppercase tracking-wider text-slate-500">
              #
            </th>

            <th className="px-6 py-5 text-xs font-bold uppercase tracking-wider text-slate-500">
              Nombre
            </th>

            <th className="px-6 py-5 text-xs font-bold uppercase tracking-wider text-slate-500">
              Precio
            </th>

            <th className="px-6 py-5 text-xs font-bold uppercase tracking-wider text-slate-500">
              Cambio 24h
            </th>

            <th className="px-6 py-5 text-xs font-bold uppercase tracking-wider text-slate-500 text-right">
              Favorito
            </th>
          </tr>
        </thead>

        <tbody className="divide-y divide-slate-100">
          {coins.map((coin) => (
            <Coin
              key={coin.id}
              {...coin}
              onRemoveFavorite={onRemoveFavorite}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default CoinsTable;
