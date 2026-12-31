import products from "../data/products";
import ProductCard from "./ProductCard";

function ProductSection() {
    return (
        <section className="product-section">
            <h1 className="section-title">Featured products</h1>
            <p className="section-subtitle">Everyday tech and accessories for your desk and bag</p>
            {products.length === 0 && (
                <p className="empty-message">No products available.</p>
            )}
            <div className="product-grid">
                {products.map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
                </div>
        </section>
    )
}

export default ProductSection;
