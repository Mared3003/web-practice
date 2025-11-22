import { ProductCard } from '@/entities/product'

const hoodies = Array.from({ length: 6 }).map((_, i) => ({
  id: `h${i+1}`, title: 'Худи с принтом', price: i ? 1199 : 999, oldPrice: i ? null : 1199
}))
const shorts = Array.from({ length: 6 }).map((_, i) => ({
  id: `s${i+1}`, title: 'Широкие шорты', price: 999, oldPrice: i ? null : 1199
}))

export default function CatalogPage() {
  return (
    <div className="space-y-6">
      <section>
        <h2 className="mb-3 text-2xl font-bold">Худи</h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3 xl:grid-cols-6">
          {hoodies.map((p) => <ProductCard key={p.id} p={p} />)}
        </div>
      </section>
      <section>
        <h2 className="mb-3 text-2xl font-bold">Шорты</h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3 xl:grid-cols-6">
          {shorts.map((p) => <ProductCard key={p.id} p={p} />)}
        </div>
      </section>
    </div>
  )
}
