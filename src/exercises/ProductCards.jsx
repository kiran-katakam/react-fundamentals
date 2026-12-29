export function ProductCard({ name, price, category, image }) {
  return (
    <article className="card product-card">
      <img src={image} alt="" width="240" height="144" />
      <div className="product-details">
        <p>{category}</p>
        <h3>{name}</h3>
        <strong>${price.toFixed(2)}</strong>
      </div>
    </article>
  )
}

export default function ProductCards({ products }) {
  return (
    <div className="card-grid">
      {products.map((product) => <ProductCard key={product.id} {...product} />)}
    </div>
  )
}
