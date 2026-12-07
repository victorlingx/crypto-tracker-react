import { Link, NavLink } from "react-router-dom";

function Header() {
  const linkClasses = ({ isActive }: { isActive: boolean }) =>
    `font-medium text-sm transition-colors ${
      isActive ? "text-[#087F78]" : "text-slate-500 hover:text-slate-900"
    }`;

  return (
    <header className="relative z-10 w-full bg-white shadow-sm px-[5%] py-5">
      <div className="max-w-[1400px] mx-auto flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
        <Link
          className="text-2xl font-bold tracking-tight text-slate-900"
          to="/"
        >
          <span className="text-[#087F78]">Crypto</span> Dashboard
        </Link>

        <nav>
          <ul className="flex items-center gap-8">
            <li>
              <NavLink to="/" end className={linkClasses}>
                Overview
              </NavLink>
            </li>

            <li>
              <NavLink to="/watchlist" className={linkClasses}>
                Watchlist
              </NavLink>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Header;
