import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Navigation from './Navigation'
import Footer from './Footer'
import './Profile.css'

export default function Profile() {
    const navigate = useNavigate()
    const [currentUser, setCurrentUser] = useState(null)
    const [showEditModal, setShowEditModal] = useState(false)
    const [editFormData, setEditFormData] = useState({
        name: '',
        phone: '',
        address: ''
    })
    const [purchaseHistory, setPurchaseHistory] = useState([])

    useEffect(() => {
        const user = localStorage.getItem('currentUser')
        if (!user) {
            navigate('/login')
            return
        }

        const userData = JSON.parse(user)
        setCurrentUser(userData)
        setEditFormData({
            name: userData.name,
            phone: userData.phone || '',
            address: userData.address || ''
        })

        const history = JSON.parse(localStorage.getItem('purchaseHistory') || '[]')
        setPurchaseHistory(history)
    }, [navigate])

    const handleLogout = () => {
        if (confirm('Are you sure you want to logout?')) {
            localStorage.removeItem('currentUser')
            navigate('/login')
        }
    }

    const handleEditClick = () => {
        setShowEditModal(true)
    }

    const handleEditChange = (e) => {
        const { name, value } = e.target
        setEditFormData(prev => ({ ...prev, [name]: value }))
    }

    const handleEditSubmit = (e) => {
        e.preventDefault()

        if (!editFormData.name || !editFormData.phone || !editFormData.address) {
            alert('Please fill all fields')
            return
        }

        const phoneRegex = /^[\d\s\-\+\(\)]{10,}$/
        if (!phoneRegex.test(editFormData.phone)) {
            alert('Please enter a valid phone number')
            return
        }

        const updatedUser = {
            ...currentUser,
            name: editFormData.name,
            phone: editFormData.phone,
            address: editFormData.address
        }

        localStorage.setItem('currentUser', JSON.stringify(updatedUser))
        setCurrentUser(updatedUser)
        setShowEditModal(false)
        alert('✓ Profile updated successfully!')
    }

    const deletePurchaseHistory = () => {
        if (confirm('Are you sure you want to delete all purchase history? This cannot be undone.')) {
            localStorage.setItem('purchaseHistory', JSON.stringify([]))
            setPurchaseHistory([])
            alert('✓ Purchase history deleted successfully!')
        }
    }

    const calculateOrderSummary = () => {
        const totalPurchases = purchaseHistory.length
        let totalSpent = 0
        let totalItems = 0

        purchaseHistory.forEach(purchase => {
            const amount = purchase.totalAmount || (purchase.price * purchase.quantity)
            totalSpent += amount
            totalItems += purchase.quantity
        })

        return { totalPurchases, totalSpent, totalItems }
    }

    const { totalPurchases, totalSpent, totalItems } = calculateOrderSummary()

    if (!currentUser) {
        return <div>Loading...</div>
    }

    return (
        <div>
            <Navigation />

            <div className="profile-container">
                {/* User Information Section - MOVED TO TOP */}
                <section className="user-info-section">
                    <div className="container">
                        <div className="user-info-card">
                            <div className="user-info-header">
                                <h2>👤 User Information</h2>
                                <button className="edit-btn" id="editBtn" onClick={handleEditClick}>✏️ Edit Profile</button>
                            </div>
                            <div className="user-info-content">
                                <div className="user-greeting">
                                    <h3>Hello, <span id="userName">{currentUser.name}</span>! 👋</h3>
                                    <p>Welcome to your GoBazaar Profile</p>
                                </div>
                                <div className="user-details">
                                    <div className="detail-item">
                                        <label>Name:</label>
                                        <span id="detailName">{currentUser.name}</span>
                                    </div>
                                    <div className="detail-item">
                                        <label>Email:</label>
                                        <span id="detailEmail">{currentUser.email}</span>
                                    </div>
                                    <div className="detail-item">
                                        <label>Phone:</label>
                                        <span id="detailPhone">{currentUser.phone || 'Not provided'}</span>
                                    </div>
                                    <div className="detail-item">
                                        <label>Address:</label>
                                        <span id="detailAddress">{currentUser.address || 'Not provided'}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Order Summary Cards */}
                <section className="order-summary">
                    <div className="container">
                        <h2>Order Summary</h2>
                        <div className="summary-cards">
                            <div className="summary-card">
                                <div className="summary-icon">🛍️</div>
                                <div className="summary-content">
                                    <span className="summary-label">Total Purchases</span>
                                    <span className="summary-value" id="totalPurchases">{totalPurchases}</span>
                                </div>
                            </div>
                            <div className="summary-card">
                                <div className="summary-icon">💰</div>
                                <div className="summary-content">
                                    <span className="summary-label">Total Spent</span>
                                    <span className="summary-value" id="totalSpent">₹{totalSpent}</span>
                                </div>
                            </div>
                            <div className="summary-card">
                                <div className="summary-icon">📦</div>
                                <div className="summary-content">
                                    <span className="summary-label">Total Items</span>
                                    <span className="summary-value" id="totalItems">{totalItems}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Purchase History Section */}
                <section className="purchase-history-section">
                    <div className="container">
                        <div className="history-header">
                            <h2>📜 Purchase History</h2>
                            {purchaseHistory.length > 0 && (
                                <button className="delete-btn" onClick={deletePurchaseHistory}>🗑️ Delete History</button>
                            )}
                        </div>
                        <div id="historyContainer">
                            {purchaseHistory.length === 0 ? (
                                <div className="empty-history">
                                    <p>📭 You haven't made any purchases yet.</p>
                                    <p><a href="/">Continue Shopping →</a></p>
                                </div>
                            ) : (
                                <div className="history-list">
                                    {[...purchaseHistory].reverse().map((purchase, index) => {
                                        const totalAmount = purchase.totalAmount || (purchase.price * purchase.quantity)
                                        return (
                                            <div key={index} className="history-item">
                                                <div className="history-header">
                                                    <span className="history-product">#{purchaseHistory.length - index}. {purchase.productName}</span>
                                                    <span className="history-date">{purchase.purchaseDate} {purchase.purchaseTime || ''}</span>
                                                </div>
                                                <div className="history-details">
                                                    <div className="detail">
                                                        <strong>Category:</strong> {purchase.category.charAt(0).toUpperCase() + purchase.category.slice(1)}
                                                    </div>
                                                    <div className="detail">
                                                        <strong>Unit Price:</strong> ₹{purchase.price}
                                                    </div>
                                                    <div className="detail">
                                                        <strong>Quantity:</strong> {purchase.quantity}
                                                    </div>
                                                </div>
                                                <div className="history-price">Total: ₹{totalAmount}</div>
                                            </div>
                                        )
                                    })}
                                </div>
                            )}
                        </div>
                    </div>
                </section>

                {/* Logout Section */}
                <section className="logout-section">
                    <div className="container">
                        <button className="logout-btn" onClick={handleLogout}>Logout</button>
                    </div>
                </section>
            </div>

            {/* Edit Profile Modal */}
            {showEditModal && (
                <div className="modal active">
                    <div className="modal-content">
                        <span className="close" onClick={() => setShowEditModal(false)}>&times;</span>
                        <h2>Edit Profile</h2>
                        <form id="editForm" onSubmit={handleEditSubmit}>
                            <div className="form-group">
                                <label htmlFor="editName">Full Name</label>
                                <input
                                    type="text"
                                    id="editName"
                                    name="name"
                                    value={editFormData.name}
                                    onChange={handleEditChange}
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label htmlFor="editPhone">Phone Number</label>
                                <input
                                    type="tel"
                                    id="editPhone"
                                    name="phone"
                                    value={editFormData.phone}
                                    onChange={handleEditChange}
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label htmlFor="editAddress">Address</label>
                                <textarea
                                    id="editAddress"
                                    name="address"
                                    value={editFormData.address}
                                    onChange={handleEditChange}
                                    required
                                    rows="3"
                                />
                            </div>
                            <div className="modal-footer">
                                <button type="button" className="btn-cancel" onClick={() => setShowEditModal(false)}>Cancel</button>
                                <button type="submit" className="btn-add-to-cart">Save Changes</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            <Footer />
        </div>
    )
}
