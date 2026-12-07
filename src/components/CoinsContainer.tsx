import { useEffect, useRef, useState } from "react";
import CoinsTable from "./CoinsTable";
import CoinsNoFound from "./CoinsNoFound";
import Loading from "./Loading";
import ErrorMessage from "./ErrorMessage";
import { URL_API, COINGECKO_API_KEY, URL_COINS } from "../constans/api";
import type { CoinInterface } from "../interfaces/CoinInterface";

function CoinsContainer() {
  const [coinsList, setCoinsList] = useState<CoinInterface[]>([]);
  const [coinsListOriginal, setCoinsListOriginal] = useState<CoinInterface[]>(
    [],
  );
  const searchInput = useRef<HTMLInputElement>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch(`${URL_API}/${URL_COINS}&x_cg_demo_api_key=${COINGECKO_API_KEY}`)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Error al obtener las criptomonedas");
        }
        return response.json();
      })
      .then((data: CoinInterface[]) => {
        setCoinsList(data);
        setCoinsListOriginal(data);
      })
      .catch((error) => {
        console.error("Error fetching data:", error);
        setError("No se pudieron cargar las criptomonedas.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  function handleSearch() {
    const searchValue = searchInput.current?.value.toLowerCase() || "";

    const newCoinsList = coinsListOriginal.filter((coin) =>
      coin.name.toLowerCase().includes(searchValue),
    );

    setCoinsList(newCoinsList);
  }

  if (loading) {
    return <Loading label="Cargando criptomonedas" />;
  }

  if (error) {
    return <ErrorMessage message={error} />;
  }

  return (
    <section className="w-full max-w-7xl mx-auto">
      <div className="my-8">
        <h2 className="text-3xl font-bold tracking-tight text-slate-900 mb-2 mt-5">
          Overview
        </h2>

        <p className="text-slate-500 text-sm sm:text-base">
          Visualiza las principales criptomonedas del mercado.
        </p>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-7">
        <input
          type="text"
          placeholder="Buscar criptomoneda..."
          ref={searchInput}
          onChange={handleSearch}
          className="w-full px-4 py-3 mb-10 text-sm text-slate-700 bg-slate-50 border border-slate-200 rounded-xl outline-none transition-all duration-200 placeholder:text-slate-400 focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
        />
        {coinsList.length > 0 ? (
          <CoinsTable coins={coinsList} />
        ) : (
          <CoinsNoFound />
        )}
      </div>
    </section>
  );
}

export default CoinsContainer;
