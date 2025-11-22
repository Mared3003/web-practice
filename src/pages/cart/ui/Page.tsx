import { useCart } from '@/features/add-to-cart'

export default function CartPage() {
  const { items } = useCart()
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Корзина</h1>
      {items.length === 0 ? (
        <p className="text-gray-600">Пока пусто</p>
      ) : (
        <ul className="list-disc pl-5">
          {items.map((id) => <li key={id}>{id}</li>)}
        </ul>
      )}
    </div>
  )
}
