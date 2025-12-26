import { useEffect, useState, useRef } from "react";
import {
  ArrowUpRight,
  ArrowDownRight,
  Filter,
  Loader2,
  Plus,
  AlertCircle,
} from "lucide-react";

export default function MarketTable() {
  const [coins, setCoins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const isMounted = useRef(true);

  // CACHE CONFIGURATION
  const CACHE_KEY = "novaFi_crypto_data";
  const CACHE_DURATION = 60 * 1000; // 60 seconds (Time before we actually fetch new data)

  const fetchMarketData = async (
    pageNum,
    isLoadMore = false,
    forceRefresh = false
  ) => {
    try {
      if (!isLoadMore) setIsRefreshing(true);
      setError(null);

      // 1. CHECK CACHE (Unless we are forcing a refresh or loading more pages)
      if (!isLoadMore && !forceRefresh && pageNum === 1) {
        const cachedData = localStorage.getItem(CACHE_KEY);
        if (cachedData) {
          const { data, timestamp } = JSON.parse(cachedData);
          const now = Date.now();
          // If data is fresh (less than 60s old), use it and STOP here.
          if (now - timestamp < CACHE_DURATION) {
            console.log("Using cached data (API saved!)");
            setCoins(data);
            setLoading(false);
            setIsRefreshing(false);
            return;
          }
        }
      }

      // 2. FETCH NEW DATA (If cache is old or missing)
      console.log("Fetching fresh data from API...");
      const response = await fetch(
        `https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=${pageNum}&sparkline=false`
      );

      if (response.status === 429)
        throw new Error("Rate limit exceeded. Try again in 1 minute.");
      if (!response.ok) throw new Error("Failed to fetch data");

      const data = await response.json();

      if (isMounted.current) {
        if (isLoadMore) {
          setCoins((prev) => [...prev, ...data]);
        } else {
          // If fetching page 1, SAVE to cache
          if (pageNum === 1) {
            localStorage.setItem(
              CACHE_KEY,
              JSON.stringify({
                data: data,
                timestamp: Date.now(),
              })
            );
            setCoins(data);
          }
        }
        setLoading(false);
        setIsRefreshing(false);
      }
    } catch (err) {
      if (isMounted.current) {
        console.error("Market API Error:", err);
        setError(err.message);
        setLoading(false);
        setIsRefreshing(false);
      }
    }
  };

  useEffect(() => {
    isMounted.current = true;
    fetchMarketData(1);

    // Auto-refresh data every 60 seconds
    const interval = setInterval(() => {
      fetchMarketData(1, false, true); // true = force refresh ignoring cache
    }, 60000);

    return () => {
      isMounted.current = false;
      clearInterval(interval);
    };
  }, []);

  const handleLoadMore = () => {
    const nextPage = page + 1;
    setPage(nextPage);
    fetchMarketData(nextPage, true);
  };

  // Manual Refresh Button Handler
  const handleManualRefresh = () => {
    fetchMarketData(1, false, true);
  };

  return (
    <section id="market" className="py-20 bg-gray-50 dark:bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-end md:items-center mb-10 gap-4">
          <div>
            <div className="flex items-center gap-3">
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
                Market Update
              </h2>
              {isRefreshing && !error && (
                <span className="flex h-2 w-2 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                </span>
              )}
            </div>
            <p className="text-slate-500 dark:text-slate-400 mt-2">
              Live global prices
            </p>
          </div>
          <div className="flex gap-2">
            {/* Added Manual Refresh Button */}
            <button
              onClick={handleManualRefresh}
              className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg text-sm font-medium hover:border-primary transition-colors text-slate-700 dark:text-slate-300"
            >
              Refresh
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg text-sm font-medium hover:border-primary transition-colors text-slate-700 dark:text-slate-300">
              <Filter size={16} /> Filter
            </button>
          </div>
        </div>

        {/* Error State Display */}
        {error && coins.length === 0 && (
          <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl p-6 text-center mb-8">
            <AlertCircle className="w-10 h-10 text-red-500 mx-auto mb-2" />
            <h3 className="text-lg font-semibold text-red-700 dark:text-red-400">
              Unable to load prices
            </h3>
            <p className="text-red-600 dark:text-red-300 mb-4">{error}</p>
            <button
              onClick={handleManualRefresh}
              className="px-4 py-2 bg-red-100 dark:bg-red-800 text-red-700 dark:text-white rounded-lg font-medium hover:bg-red-200"
            >
              Try Again
            </button>
          </div>
        )}

        {/* Table Container */}
        <div className="overflow-x-auto rounded-2xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-dark shadow-xl min-h-[400px]">
          {loading && coins.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-64 space-y-4">
              <Loader2 className="w-10 h-10 text-primary animate-spin" />
              <p className="text-slate-500">Loading live prices...</p>
            </div>
          ) : (
            coins.length > 0 && (
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-gray-100 dark:border-slate-800 text-xs uppercase text-slate-500 dark:text-slate-400 bg-gray-50/50 dark:bg-slate-800/30">
                    <th className="px-6 py-4 font-semibold">Asset</th>
                    <th className="px-6 py-4 font-semibold">Price</th>
                    <th className="px-6 py-4 font-semibold">24h Change</th>
                    <th className="px-6 py-4 font-semibold hidden md:table-cell">
                      Market Cap
                    </th>
                    <th className="px-6 py-4 font-semibold text-right">
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-slate-800">
                  {coins.map((coin) => (
                    <tr
                      key={coin.id}
                      className="hover:bg-gray-50 dark:hover:bg-slate-800/50 transition-colors group cursor-pointer"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={coin.image}
                            alt={coin.name}
                            className="w-8 h-8 rounded-full"
                          />
                          <div>
                            <span className="font-semibold text-slate-900 dark:text-white block">
                              {coin.name}
                            </span>
                            <span className="text-xs text-slate-500 uppercase">
                              {coin.symbol}
                            </span>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 font-medium text-slate-900 dark:text-white">
                        ${coin.current_price.toLocaleString()}
                      </td>
                      <td className="px-6 py-4">
                        <div
                          className={`flex items-center gap-1 font-medium ${
                            coin.price_change_percentage_24h > 0
                              ? "text-green-500"
                              : "text-red-500"
                          }`}
                        >
                          {coin.price_change_percentage_24h > 0 ? (
                            <ArrowUpRight size={16} />
                          ) : (
                            <ArrowDownRight size={16} />
                          )}
                          {coin.price_change_percentage_24h.toFixed(2)}%
                        </div>
                      </td>
                      <td className="px-6 py-4 text-slate-500 hidden md:table-cell">
                        ${coin.market_cap.toLocaleString()}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button className="px-4 py-2 rounded-lg bg-primary/10 text-primary font-medium text-sm hover:bg-primary hover:text-white transition-all opacity-0 group-hover:opacity-100 transform translate-x-2 group-hover:translate-x-0">
                          Trade
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )
          )}
        </div>

        {/* Load More Button */}
        <div className="mt-8 text-center">
          <button
            onClick={handleLoadMore}
            disabled={loading || !!error}
            className="inline-flex items-center gap-2 px-6 py-3 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-full font-semibold text-slate-700 dark:text-white hover:border-primary hover:text-primary transition-all shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Loading..." : "View More Cryptocurrencies"}{" "}
            <Plus size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}
