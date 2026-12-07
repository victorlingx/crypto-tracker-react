import { BrowserRouter, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import CoinsContainer from "./components/CoinsContainer";
import NoFound from "./components/NoFound";
import WatchlistContainer from "./components/WatchlistContainer";
import CoinMain from "./components/CoinMain";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<CoinsContainer />} />
            <Route path="watchlist" element={<WatchlistContainer />} />
            <Route path="coin/:id" element={<CoinMain />} />
          </Route>
          <Route path="*" element={<NoFound />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
