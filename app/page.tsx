import Link from 'next/link';

type Product = {
    id: number;
    name: string;
    price: number;
    description: string;
    badge: string;
};

async function getProducts(): Promise<Product[]> {
    return [
        {
            id: 1,
            name: 'Aurora Headphones',
            price: 129,
            description: 'Immersive sound with a lightweight over-ear design.',
            badge: 'Best Seller',
        },
        {
            id: 2,
            name: 'Nimbus Backpack',
            price: 89,
            description: 'Water-resistant storage for everyday travel and work.',
            badge: 'New',
        },
        {
            id: 3,
            name: 'Lumen Lamp',
            price: 64,
            description: 'A warm glow that adds comfort to your workspace.',
            badge: 'Editor Pick',
        },
    ];
}

export default async function HomePage() {
    const products = await getProducts();

    return (
        <main className="page-shell">
            <section className="hero">
                <div>
                    <p className="eyebrow">Next.js SSR learning project</p>
                    <h1>Build your first e-commerce experience with server-rendered pages.</h1>
                    <p className="hero-copy">
                        This starter store shows how a Next.js app can render content on the server first,
                        making your storefront fast and SEO-friendly.
                    </p>
                    <div className="hero-actions">
                        <Link href="#products" className="primary-link">
                            Explore products
                        </Link>
                        <Link href="#learn" className="secondary-link">
                            Learn SSR
                        </Link>
                    </div>
                </div>
                <aside className="hero-card">
                    <h2>Why SSR matters</h2>
                    <p>
                        Server-rendered pages deliver HTML quickly and help search engines understand your
                        content better.
                    </p>
                </aside>
            </section>

            <section id="products" className="products-section">
                <div className="section-heading">
                    <div>
                        <p className="eyebrow">Featured products</p>
                        <h2>Curated picks for your first storefront</h2>
                    </div>
                    <Link href="#" className="text-link">
                        View all
                    </Link>
                </div>

                <div className="product-grid">
                    {products.map((product) => (
                        <article key={product.id} className="product-card">
                            <span className="badge">{product.badge}</span>
                            <h3>{product.name}</h3>
                            <p>{product.description}</p>
                            <div className="product-footer">
                                <strong>${product.price}</strong>
                                <button type="button">Add to cart</button>
                            </div>
                        </article>
                    ))}
                </div>
            </section>

            <section id="learn" className="info-section">
                <h2>What you can build next</h2>
                <ul>
                    <li>Product detail pages with dynamic routes</li>
                    <li>A cart and checkout flow</li>
                    <li>Real data fetching from an API or database</li>
                </ul>
            </section>
        </main>
    );
}
