import { AddToCartButton } from '@/features/add-to-cart'

export function ProductCard({ p }) {
  const hasSale = typeof p.oldPrice === 'number' && p.oldPrice > p.price
  const pct = hasSale ? Math.round((1 - p.price / p.oldPrice) * 100) : 0

  return (
    <article className="rounded-xl border border-transparent shadow-sm p-3 flex flex-col gap-2 hover:border-gray-300 transition">
      <div className="h-40 rounded border bg-gray-50 relative">
        <button
              className="absolute top-2 right-2 grid place-items-center w-7 h-7 rounded bg-white/90 border border-transparent"
              aria-label="В избранное"
              onClick={(e) => {
                const img = e.currentTarget.firstChild
                const filled = img.getAttribute('data-on') === '1'
                img.src = filled ? '/icons/heart.svg' : '/icons/heart_filled.svg'
                img.setAttribute('data-on', filled ? '0' : '1')
              }}
            >
              <img src="/icons/heart.svg" alt="" className="w-4 h-4" data-on="0" />
        </button>
      </div>

      <div className="flex items-center gap-2 font-semibold">
        {hasSale && (
          <img
            src="/icons/discount2.svg"
            alt="Скидка"
            title={`Скидка ${pct}%`}
            className="w-4 h-4"
          />
        )}
        <span>{p.price.toLocaleString('ru-RU')} ₽</span>
        {hasSale && (
          <span className="text-gray-500 line-through font-normal">
            {p.oldPrice.toLocaleString('ru-RU')} ₽
          </span>
        )}
      </div>

      <p className="text-sm text-gray-600">{p.title}</p>
      <AddToCartButton id={p.id} />
    </article>
  )
}
