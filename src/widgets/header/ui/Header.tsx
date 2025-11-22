// src/widgets/header/ui/Header.tsx
import { Link, NavLink } from 'react-router-dom'

export function Header() {
  return (
    <header className="border-b">
      <nav className="mx-auto max-w-[1180px] px-5 h-14 grid grid-cols-[auto_1fr_auto] items-center gap-3">
        {/* слева */}
        <Link to="/" className="flex items-center gap-2">
          <img src="/icons/home.svg" alt="" className="w-5 h-5" />
          <span className="font-semibold">Магазин</span>
        </Link>

        {/* центр — поиск */}
        <form role="search" className="justify-self-center w-full max-w-[560px]">
          <input className="search__input w-full" type="search" placeholder="Поиск..." />
        </form>

        {/* справа — иконки */}
        <div className="justify-self-end flex items-center gap-2">
          <button className="icon-btn" aria-label="Избранное">
            <img src="/icons/heart.svg" alt="" className="w-5 h-5" />
          </button>
          <NavLink to="/cart" className="icon-btn" aria-label="Корзина">
            <img src="/icons/cart.svg" alt="" className="w-5 h-5" />
          </NavLink>
        </div>
      </nav>
    </header>
  )
}
