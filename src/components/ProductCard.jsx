function ProductCard({ product }) {
    return (
        <article className="product-card">
            <img src={product.image} alt={product.name} className="product-image"/>
            <h2 className="product-name">{product.name}</h2>
            <p className="product-price">{product.price} MAD</p>
            {product.onSale && (<span className="badge sale-badge">SALE</span>)}
            {!product.inStock && (<span className="badge stock-badge">OUT OF STOCK</span>)}
            <p className="product-availability">{product.inStock ? 'In stock' : 'Currently unavailable'}</p>

        </article>

        
    )
}

export default ProductCard;