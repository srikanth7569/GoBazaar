import { useState } from 'react'

export default function ProductModal({ product, onConfirm, onClose, generateStars }) {
    const [quantity, setQuantity] = useState(1)

    if (!product) return null

    return (
        <div className="modal active">
            <div className="modal-content">
                <span className="close" onClick={onClose}>&times;</span>
                <h2>Add to Cart</h2>
                <div className="modal-body">
                    <div className="modal-product-image">
                        <img src={product.image} alt={product.name} onError={(e) => e.target.style.display = 'none'} />
                    </div>
                    <div className="modal-product-details">
                        <h3>{product.name}</h3>
                        <p><strong>Category:</strong> {product.category.charAt(0).toUpperCase() + product.category.slice(1)}</p>
                        <p><strong>Rating:</strong> {generateStars(product.rating)} ({product.rating}/5)</p>
                        <p><strong>Description:</strong> {product.description}</p>
                        <p><strong>Price:</strong> ₹{product.price}</p>
                        <p>
                            <strong>Quantity:</strong>
                            <input 
                                type="number" 
                                value={quantity} 
                                onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                                min="1" 
                                max="10" 
                                style={{width: '60px', padding: '5px', marginLeft: '10px'}}
                            />
                        </p>
                    </div>
                </div>
                <div className="modal-footer">
                    <button className="btn-cancel" onClick={onClose}>Cancel</button>
                    <button className="btn-add-to-cart" onClick={() => onConfirm(quantity)}>Add to Cart</button>
                </div>
            </div>
        </div>
    )
}
