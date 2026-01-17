import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Navigation from './Navigation'
import Footer from './Footer'
import ProductModal from './ProductModal'
import { products } from '../data/products'

export default function Home() {
    const navigate = useNavigate()
    const [currentFilter, setCurrentFilter] = useState('all')
    const [currentMaxPrice, setCurrentMaxPrice] = useState(10000)
    const [currentMinRating, setCurrentMinRating] = useState(0)
    const [filteredProducts, setFilteredProducts] = useState(products)
    const [selectedProduct, setSelectedProduct] = useState(null)
    const [showModal, setShowModal] = useState(false)
    const user = JSON.parse(localStorage.getItem('currentUser') || 'null')

    useEffect(() => {
        if (!user) {
            navigate('/login')
            return
        }
        filterProducts()
    }, [currentFilter, currentMaxPrice, currentMinRating, user, navigate])

    const filterProducts = () => {
        let filtered = products

        if (currentFilter !== 'all') {
            filtered = filtered.filter(p => p.category === currentFilter)
        }

        filtered = filtered.filter(p => p.price <= currentMaxPrice)
        filtered = filtered.filter(p => p.rating >= currentMinRating)

        setFilteredProducts(filtered)
    }

    const handleAddToCart = (product) => {
        setSelectedProduct(product)
        setShowModal(true)
    }

    const handleConfirmAddToCart = (quantity) => {
        const purchase = {
            productId: selectedProduct.id,
            productName: selectedProduct.name,
            category: selectedProduct.category,
            price: selectedProduct.price,
            rating: selectedProduct.rating,
            quantity: quantity,
            totalAmount: selectedProduct.price * quantity,
            purchaseDate: new Date().toLocaleDateString(),
            purchaseTime: new Date().toLocaleTimeString()
        }

        let purchaseHistory = JSON.parse(localStorage.getItem('purchaseHistory') || '[]')
        purchaseHistory.push(purchase)
        localStorage.setItem('purchaseHistory', JSON.stringify(purchaseHistory))

        alert(`✓ ${quantity} x ${selectedProduct.name} added to purchase history!\nTotal: ₹${selectedProduct.price * quantity}`)
        setShowModal(false)
    }

    const generateStars = (rating) => {
        const fullStars = Math.floor(rating)
        const hasHalfStar = rating % 1 !== 0
        let stars = '★'.repeat(fullStars)
        if (hasHalfStar) stars += '½'
        return stars
    }

    const clearFilters = () => {
        setCurrentFilter('all')
        setCurrentMaxPrice(10000)
        setCurrentMinRating(0)
    }

    return (
        <div>
            <Navigation />

            {/* Hero Section */}
            <section className="hero">
                <img 
                    src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&h=400&fit=crop" 
                    alt="Fashion Banner" 
                    className="hero-bg"
                />
                <div className="hero-content">
                    <h2>Welcome to GoBazaar</h2>
                    <p>Your Ultimate Destination for Fashion & Style</p>
                    {user && <p className="user-greeting">Welcome back, {user.name}! Happy Shopping! 🎉</p>}
                </div>
            </section>

            {/* Products Section with Sidebar Filter */}
            <section className="products-section" id="products">
                <div className="container products-container">
                    {/* Filter Sidebar */}
                    <aside className="filter-sidebar">
                        <nav className="filter-navbar-sidebar">
                            <h3 className="filter-title">🔍 Filters</h3>
                            <div className="filter-section">
                                <h4>Categories</h4>
                                <div className="filter-nav-categories">
                                    <button 
                                        className={`filter-btn ${currentFilter === 'all' ? 'active' : ''}`}
                                        onClick={() => setCurrentFilter('all')}
                                    >
                                        All Products
                                    </button>
                                    <button 
                                        className={`filter-btn ${currentFilter === 'men' ? 'active' : ''}`}
                                        onClick={() => setCurrentFilter('men')}
                                    >
                                        👨 Men
                                    </button>
                                    <button 
                                        className={`filter-btn ${currentFilter === 'women' ? 'active' : ''}`}
                                        onClick={() => setCurrentFilter('women')}
                                    >
                                        👩 Women
                                    </button>
                                    <button 
                                        className={`filter-btn ${currentFilter === 'boys' ? 'active' : ''}`}
                                        onClick={() => setCurrentFilter('boys')}
                                    >
                                        👦 Boys
                                    </button>
                                    <button 
                                        className={`filter-btn ${currentFilter === 'girls' ? 'active' : ''}`}
                                        onClick={() => setCurrentFilter('girls')}
                                    >
                                        👧 Girls
                                    </button>
                                </div>
                            </div>
                            <div className="filter-section">
                                <h4>Price Range</h4>
                                <div className="filter-group-inline">
                                    <label htmlFor="priceRange">₹ Price: <span className="filter-value">₹0 - ₹{currentMaxPrice}</span></label>
                                    <input 
                                        type="range" 
                                        id="priceRange" 
                                        min="0" 
                                        max="10000" 
                                        value={currentMaxPrice}
                                        onChange={(e) => setCurrentMaxPrice(parseInt(e.target.value))}
                                        step="100"
                                    />
                                </div>
                            </div>
                            <div className="filter-section">
                                <h4>Rating</h4>
                                <div className="filter-group-inline">
                                    <label>⭐ Rating: <span className="filter-value">{currentMinRating === 0 ? 'All' : `${currentMinRating}+ Stars`}</span></label>
                                    <div className="rating-stars-inline">
                                        {[0, 1, 2, 3, 4, 5].map(rating => (
                                            <span 
                                                key={rating}
                                                className={`star ${currentMinRating === rating ? 'active' : ''}`}
                                                onClick={() => setCurrentMinRating(rating)}
                                            >
                                                {rating === 0 ? 'All' : '★'.repeat(rating)}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                            <button className="clear-filters" onClick={clearFilters}>✕ Clear Filters</button>
                        </nav>
                    </aside>

                    {/* Products Grid */}
                    <div className="products-main">
                        <div className="products-grid">
                        {filteredProducts.length === 0 ? (
                            <div className="empty-state">
                                <h3>No products found</h3>
                                <p>Try adjusting your filters</p>
                            </div>
                        ) : (
                            filteredProducts.map(product => (
                                <div key={product.id} className="product-card" onClick={() => handleAddToCart(product)}>
                                    <div className="product-image">
                                        <img src={product.image} alt={product.name} onError={(e) => e.target.style.display = 'none'} />
                                    </div>
                                    <div className="product-info">
                                        <div className="product-category">{product.category}</div>
                                        <h3 className="product-name">{product.name}</h3>
                                        <div className="product-rating">{generateStars(product.rating)} ({product.rating})</div>
                                        <p className="product-description">{product.description}</p>
                                        <div className="product-footer">
                                            <span className="product-price">₹{product.price}</span>
                                            <button className="add-to-cart-btn" onClick={(e) => {
                                                e.stopPropagation()
                                                handleAddToCart(product)
                                            }}>
                                                Add to Cart
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                    </div>
                </div>
            </section>

            {showModal && (
                <ProductModal 
                    product={selectedProduct}
                    onConfirm={handleConfirmAddToCart}
                    onClose={() => setShowModal(false)}
                    generateStars={generateStars}
                />
            )}

            <Footer />
        </div>
    )
}
