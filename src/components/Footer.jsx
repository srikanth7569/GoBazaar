export default function Footer() {
    const handleSubscribe = (e) => {
        e.preventDefault()
        const email = e.target.email?.value
        if (email) {
            alert('Thank you for subscribing! Check your email for exclusive offers.')
            e.target.reset()
        }
    }

    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-content">
                    <div className="footer-section">
                        <h3>About GoBazaar</h3>
                        <p>Your one-stop destination for premium fashion and lifestyle products. Quality, style, and affordability combined.</p>
                        <div className="social-links">
                            <a href="#" title="Facebook">f</a>
                            <a href="#" title="Twitter">𝕏</a>
                            <a href="#" title="Instagram">📷</a>
                            <a href="#" title="LinkedIn">in</a>
                            <a href="#" title="WhatsApp">W</a>
                        </div>
                    </div>

                    <div className="footer-section">
                        <h3>Quick Links</h3>
                        <ul>
                            <li><a href="/">Home</a></li>
                            <li><a href="#products">Shop</a></li>
                            <li><a href="#about">About Us</a></li>
                            <li><a href="#contact">Contact</a></li>
                            <li><a href="/profile">Profile</a></li>
                        </ul>
                    </div>

                    <div className="footer-section">
                        <h3>Customer Service</h3>
                        <ul>
                            <li><a href="#">FAQs</a></li>
                            <li><a href="#">Shipping Info</a></li>
                            <li><a href="#">Returns</a></li>
                            <li><a href="#">Privacy Policy</a></li>
                            <li><a href="#">Terms & Conditions</a></li>
                        </ul>
                    </div>

                    <div className="footer-section">
                        <h3>Contact & Support</h3>
                        <p><strong>Email:</strong> <a href="mailto:support@gobazaar.com">support@gobazaar.com</a></p>
                        <p><strong>Phone:</strong> <a href="tel:+91-800-BAZAAR">+91-800-BAZAAR</a></p>
                        <p><strong>Address:</strong> Fashion District, New Delhi, India</p>
                        <p><strong>Hours:</strong> Mon - Fri: 9AM - 6PM IST</p>
                    </div>

                    <div className="footer-section">
                        <h3>Newsletter</h3>
                        <p>Subscribe to get special offers and updates!</p>
                        <form className="newsletter-form" onSubmit={handleSubscribe}>
                            <input type="email" name="email" placeholder="Enter your email" required />
                            <button type="submit">Subscribe</button>
                        </form>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; 2025 GoBazaar. All rights reserved. | Designed with ❤️ for Fashion Lovers</p>
                    <p>Made in India 🇮🇳 | Shipping Worldwide 🌍</p>
                </div>
            </div>
        </footer>
    )
}
