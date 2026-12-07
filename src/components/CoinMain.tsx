import { useEffect, useState } from "react";
import { URL_API, COINGECKO_API_KEY, URL_COINS } from "../constans/api";
import { Link, useParams } from "react-router-dom";
import type { CoinDetailInterface } from "../interfaces/CoinInterface";
import Loading from "./Loading";
import ErrorMessage from "./ErrorMessage";

function formatPrice(value: number | null | undefined) {
  if (value == null) return "—";
  return value.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: Math.abs(value) < 1 ? 6 : 2,
  });
}

function formatCompactUsd(value: number | null | undefined) {
  if (value == null) return "—";
  return value.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    notation: "compact",
    maximumFractionDigits: 2,
  });
}

function formatCompact(value: number | null | undefined) {
  if (value == null) return "—";
  return value.toLocaleString("en-US", {
    notation: "compact",
    maximumFractionDigits: 2,
  });
}

function formatPercent(value: number | null | undefined) {
  if (value == null) return "—";
  return `${value >= 0 ? "+" : ""}${value.toFixed(2)}%`;
}

function formatDate(value: string) {
  return new Date(value).toLocaleDateString("es-ES", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function changeColor(value: number | null | undefined) {
  return (value ?? 0) >= 0 ? "text-emerald-600" : "text-red-500";
}

interface StatCardProps {
  label: string;
  value: string;
  detail?: string;
  detailClassName?: string;
}

function StatCard({ label, value, detail, detailClassName }: StatCardProps) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
        {label}
      </p>
      <p className="mt-2 text-2xl font-bold text-slate-900">{value}</p>
      {detail && (
        <p
          className={`mt-1 text-sm font-medium ${detailClassName ?? "text-slate-400"}`}
        >
          {detail}
        </p>
      )}
    </div>
  );
}

function CoinMain() {
  const [coin, setCoin] = useState<CoinDetailInterface | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const { id } = useParams();

  useEffect(() => {
    setLoading(true);
    setError(null);

    fetch(
      `${URL_API}/${URL_COINS}&x_cg_demo_api_key=${COINGECKO_API_KEY}&ids=${id}`,
    )
      .then((response) => {
        if (!response.ok) {
          throw new Error("Error al obtener la criptomoneda");
        }
        return response.json();
      })
      .then((data: unknown) => {
        const found = Array.isArray(data)
          ? (data as CoinDetailInterface[]).find((item) => item?.id === id)
          : undefined;

        if (!found) {
          setCoin(null);
          setError(`No existe ninguna criptomoneda con el id "${id}".`);
          return;
        }

        setCoin(found);
      })
      .catch((error) => {
        console.error("Error fetching data:", error);
        setCoin(null);
        setError("No se pudo cargar la criptomoneda.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return <Loading label="Cargando criptomoneda" />;
  }

  if (error || !coin) {
    return (
      <div className="py-8 text-center">
        <ErrorMessage message={error ?? "No se pudo cargar la criptomoneda."} />
      </div>
    );
  }

  const low = coin.low_24h ?? coin.current_price;
  const high = coin.high_24h ?? coin.current_price;
  const rangePosition =
    high > low
      ? Math.min(
          100,
          Math.max(0, ((coin.current_price - low) / (high - low)) * 100),
        )
      : 50;

  const supplyBase = coin.max_supply ?? coin.total_supply;
  const supplyPercent =
    coin.circulating_supply != null && supplyBase
      ? Math.min(100, (coin.circulating_supply / supplyBase) * 100)
      : null;

  return (
    <section className="w-full max-w-7xl mx-auto py-8">
      <Link
        to="/"
        className="text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors"
      >
        ← Volver
      </Link>

      <div className="mt-6 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex items-center gap-4">
          <img
            src={coin.image}
            alt={coin.name}
            className="h-14 w-14 rounded-full object-contain"
          />
          <div>
            <div className="flex items-center gap-3">
              <h2 className="text-3xl font-bold tracking-tight text-slate-900">
                {coin.name}
              </h2>
              {coin.market_cap_rank != null && (
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                  #{coin.market_cap_rank}
                </span>
              )}
            </div>
            <p className="mt-1 text-sm font-bold uppercase tracking-wider text-[#087F78]">
              {coin.symbol}
            </p>
          </div>
        </div>

        <div className="sm:text-right">
          <p className="text-4xl font-bold tracking-tight text-slate-900">
            {formatPrice(coin.current_price)}
          </p>
          <div className="mt-2 flex items-center gap-2 sm:justify-end">
            <span
              className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                (coin.price_change_percentage_24h ?? 0) >= 0
                  ? "bg-emerald-50 text-emerald-600"
                  : "bg-red-50 text-red-500"
              }`}
            >
              {formatPercent(coin.price_change_percentage_24h)}
            </span>
            <span className="text-sm text-slate-400">
              {formatPrice(coin.price_change_24h)} en 24h
            </span>
          </div>
        </div>
      </div>

      <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
          Rango 24h
        </p>
        <div className="relative mt-4 h-2 rounded-full bg-slate-100">
          <div
            className="absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-slate-900 shadow"
            style={{ left: `${rangePosition}%` }}
          />
        </div>
        <div className="mt-3 flex justify-between text-sm">
          <span className="text-slate-500">
            Mín{" "}
            <span className="font-semibold text-slate-800">
              {formatPrice(coin.low_24h)}
            </span>
          </span>
          <span className="text-slate-500">
            Máx{" "}
            <span className="font-semibold text-slate-800">
              {formatPrice(coin.high_24h)}
            </span>
          </span>
        </div>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Capitalización"
          value={formatCompactUsd(coin.market_cap)}
          detail={`${formatPercent(coin.market_cap_change_percentage_24h)} en 24h`}
          detailClassName={changeColor(coin.market_cap_change_percentage_24h)}
        />
        <StatCard
          label="Volumen 24h"
          value={formatCompactUsd(coin.total_volume)}
          detail={
            coin.market_cap
              ? `${((coin.total_volume / coin.market_cap) * 100).toFixed(1)}% de la capitalización`
              : undefined
          }
        />
        <StatCard
          label="Valoración diluida"
          value={formatCompactUsd(coin.fully_diluted_valuation)}
          detail="Con todo el suministro emitido"
        />
        <StatCard
          label="Suministro máximo"
          value={coin.max_supply != null ? formatCompact(coin.max_supply) : "∞"}
          detail={
            coin.max_supply != null ? coin.symbol.toUpperCase() : "Sin límite"
          }
        />
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Suministro
          </p>
          <dl className="mt-4 space-y-3 text-sm">
            <div className="flex justify-between">
              <dt className="text-slate-500">En circulación</dt>
              <dd className="font-semibold text-slate-800">
                {formatCompact(coin.circulating_supply)}
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-slate-500">Total</dt>
              <dd className="font-semibold text-slate-800">
                {formatCompact(coin.total_supply)}
              </dd>
            </div>
          </dl>
          {supplyPercent != null && (
            <>
              <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full bg-slate-900"
                  style={{ width: `${supplyPercent}%` }}
                />
              </div>
              <p className="mt-2 text-xs text-slate-400">
                {supplyPercent.toFixed(1)}% del suministro{" "}
                {coin.max_supply != null ? "máximo" : "total"} en circulación
              </p>
            </>
          )}
        </div>

        <StatCard
          label="Máximo histórico"
          value={formatPrice(coin.ath)}
          detail={`${formatPercent(coin.ath_change_percentage)} desde ${formatDate(coin.ath_date)}`}
          detailClassName={changeColor(coin.ath_change_percentage)}
        />
        <StatCard
          label="Mínimo histórico"
          value={formatPrice(coin.atl)}
          detail={`${formatPercent(coin.atl_change_percentage)} desde ${formatDate(coin.atl_date)}`}
          detailClassName={changeColor(coin.atl_change_percentage)}
        />
      </div>

      <p className="mt-8 text-xs text-slate-400">
        Última actualización:{" "}
        {new Date(coin.last_updated).toLocaleString("es-ES", {
          dateStyle: "medium",
          timeStyle: "short",
        })}
      </p>
    </section>
  );
}

export default CoinMain;
