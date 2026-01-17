import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import './Login.css'

export default function Login() {
    const navigate = useNavigate()
    const [isLogin, setIsLogin] = useState(true)
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        confirmPassword: '',
        name: '',
        phone: '',
        address: ''
    })
    const [errors, setErrors] = useState({})
    const [rememberMe, setRememberMe] = useState(false)

    useEffect(() => {
        const user = localStorage.getItem('currentUser')
        if (user) {
            navigate('/')
        }

        const savedEmail = localStorage.getItem('rememberedEmail')
        if (savedEmail) {
            setFormData(prev => ({ ...prev, email: savedEmail }))
            setRememberMe(true)
        }
    }, [navigate])

    const initializeUsers = () => {
        if (!localStorage.getItem('gobazaarUsers')) {
            localStorage.setItem('gobazaarUsers', JSON.stringify([]))
        }
    }

    const getAllUsers = () => {
        return JSON.parse(localStorage.getItem('gobazaarUsers') || '[]')
    }

    const findUserByEmail = (email) => {
        const users = getAllUsers()
        return users.find(u => u.email === email.toLowerCase())
    }

    const registerUser = (userData) => {
        const users = getAllUsers()
        userData.id = Date.now()
        userData.registrationDate = new Date().toLocaleDateString()
        users.push(userData)
        localStorage.setItem('gobazaarUsers', JSON.stringify(users))
        return userData
    }

    const validateEmail = (email) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        return emailRegex.test(email)
    }

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData(prev => ({ ...prev, [name]: value }))
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }))
        }
    }

    const validateLoginForm = () => {
        const newErrors = {}
        if (!formData.email) {
            newErrors.email = 'Email is required'
        } else if (!validateEmail(formData.email)) {
            newErrors.email = 'Please enter a valid email'
        }
        if (!formData.password) {
            newErrors.password = 'Password is required'
        } else if (formData.password.length < 6) {
            newErrors.password = 'Password must be at least 6 characters'
        }
        return newErrors
    }

    const validateSignupForm = () => {
        const newErrors = {}
        if (!formData.name) {
            newErrors.name = 'Name is required'
        }
        if (!formData.email) {
            newErrors.email = 'Email is required'
        } else if (!validateEmail(formData.email)) {
            newErrors.email = 'Please enter a valid email'
        }
        if (!formData.phone) {
            newErrors.phone = 'Phone is required'
        }
        if (!formData.address) {
            newErrors.address = 'Address is required'
        }
        if (!formData.password) {
            newErrors.password = 'Password is required'
        } else if (formData.password.length < 6) {
            newErrors.password = 'Password must be at least 6 characters'
        }
        if (formData.password !== formData.confirmPassword) {
            newErrors.confirmPassword = 'Passwords do not match'
        }
        return newErrors
    }

    const handleLogin = (e) => {
        e.preventDefault()
        initializeUsers()

        const newErrors = validateLoginForm()
        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors)
            return
        }

        const user = findUserByEmail(formData.email)
        if (!user || user.password !== formData.password) {
            setErrors({ submit: 'Invalid email or password' })
            return
        }

        localStorage.setItem('currentUser', JSON.stringify(user))
        if (rememberMe) {
            localStorage.setItem('rememberedEmail', formData.email)
        } else {
            localStorage.removeItem('rememberedEmail')
        }

        if (!localStorage.getItem('purchaseHistory')) {
            localStorage.setItem('purchaseHistory', JSON.stringify([]))
        }

        navigate('/')
    }

    const handleSignup = (e) => {
        e.preventDefault()
        initializeUsers()

        const newErrors = validateSignupForm()
        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors)
            return
        }

        if (findUserByEmail(formData.email)) {
            setErrors({ submit: 'Email already registered' })
            return
        }

        const newUser = registerUser({
            name: formData.name,
            email: formData.email.toLowerCase(),
            phone: formData.phone,
            address: formData.address,
            password: formData.password
        })

        localStorage.setItem('currentUser', JSON.stringify(newUser))
        localStorage.setItem('purchaseHistory', JSON.stringify([]))
        navigate('/')
    }

    return (
        <div className="auth-wrapper">
            <div className="auth-image-section">
                <img 
                    src="https://images.unsplash.com/photo-1567521464027-f127ff144326?w=500&h=800&fit=crop" 
                    alt="Fashion" 
                    className="auth-image"
                />
                <div className="image-overlay">
                    <h2>Fashion Forward</h2>
                    <p>Discover the latest trends and styles</p>
                </div>
            </div>

            <div className="auth-form-section">
                <div className="auth-tabs">
                    <button 
                        className={`tab-btn ${isLogin ? 'active' : ''}`}
                        onClick={() => { setIsLogin(true); setErrors({}); }}
                    >
                        Sign In
                    </button>
                    <button 
                        className={`tab-btn ${!isLogin ? 'active' : ''}`}
                        onClick={() => { setIsLogin(false); setErrors({}); }}
                    >
                        Create Account
                    </button>
                </div>

                <div className="login-container">
                    {isLogin ? (
                        <div className="login-box">
                            <div className="form-header">
                                <h2 className="form-title">Welcome Back</h2>
                                <p className="form-subtitle">Login to your account and explore amazing deals</p>
                            </div>

                            <form onSubmit={handleLogin}>
                                {errors.submit && <div style={{color: '#ff6b6b', marginBottom: '15px'}}>{errors.submit}</div>}
                                
                                <div className="form-group">
                                    <label htmlFor="email">Email Address</label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="Enter your email"
                                        className={errors.email ? 'error' : ''}
                                    />
                                    {errors.email && <span className="error-message">{errors.email}</span>}
                                </div>

                                <div className="form-group">
                                    <label htmlFor="password">Password</label>
                                    <input
                                        type="password"
                                        id="password"
                                        name="password"
                                        value={formData.password}
                                        onChange={handleChange}
                                        placeholder="Enter your password"
                                        className={errors.password ? 'error' : ''}
                                    />
                                    {errors.password && <span className="error-message">{errors.password}</span>}
                                </div>

                                <div className="form-group checkbox">
                                    <input
                                        type="checkbox"
                                        id="rememberMe"
                                        checked={rememberMe}
                                        onChange={(e) => setRememberMe(e.target.checked)}
                                    />
                                    <label htmlFor="rememberMe">Remember me</label>
                                </div>

                                <button type="submit" className="login-btn">Login</button>
                            </form>

                            <div className="auth-links">
                                <p>Don't have an account? <a href="#" onClick={() => setIsLogin(false)} className="signup-link">Sign up here</a></p>
                            </div>
                        </div>
                    ) : (
                        <div className="login-box">
                            <div className="form-header">
                                <h2 className="form-title">Join GoBazaar</h2>
                                <p className="form-subtitle">Create an account and discover exclusive offers</p>
                            </div>

                            <form onSubmit={handleSignup}>
                                {errors.submit && <div style={{color: '#ff6b6b', marginBottom: '15px'}}>{errors.submit}</div>}
                                
                                <div className="form-group">
                                    <label htmlFor="name">Full Name</label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        placeholder="Enter your full name"
                                        className={errors.name ? 'error' : ''}
                                    />
                                    {errors.name && <span className="error-message">{errors.name}</span>}
                                </div>

                                <div className="form-group">
                                    <label htmlFor="signupEmail">Email Address</label>
                                    <input
                                        type="email"
                                        id="signupEmail"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="Enter your email"
                                        className={errors.email ? 'error' : ''}
                                    />
                                    {errors.email && <span className="error-message">{errors.email}</span>}
                                </div>

                                <div className="form-group">
                                    <label htmlFor="phone">Phone Number</label>
                                    <input
                                        type="tel"
                                        id="phone"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        placeholder="Enter your phone number"
                                        className={errors.phone ? 'error' : ''}
                                    />
                                    {errors.phone && <span className="error-message">{errors.phone}</span>}
                                </div>

                                <div className="form-group">
                                    <label htmlFor="address">Address</label>
                                    <textarea
                                        id="address"
                                        name="address"
                                        value={formData.address}
                                        onChange={handleChange}
                                        placeholder="Enter your address"
                                        className={errors.address ? 'error' : ''}
                                        rows="3"
                                    />
                                    {errors.address && <span className="error-message">{errors.address}</span>}
                                </div>

                                <div className="form-group">
                                    <label htmlFor="signupPassword">Password</label>
                                    <input
                                        type="password"
                                        id="signupPassword"
                                        name="password"
                                        value={formData.password}
                                        onChange={handleChange}
                                        placeholder="Create a password"
                                        className={errors.password ? 'error' : ''}
                                    />
                                    {errors.password && <span className="error-message">{errors.password}</span>}
                                </div>

                                <div className="form-group">
                                    <label htmlFor="confirmPassword">Confirm Password</label>
                                    <input
                                        type="password"
                                        id="confirmPassword"
                                        name="confirmPassword"
                                        value={formData.confirmPassword}
                                        onChange={handleChange}
                                        placeholder="Confirm your password"
                                        className={errors.confirmPassword ? 'error' : ''}
                                    />
                                    {errors.confirmPassword && <span className="error-message">{errors.confirmPassword}</span>}
                                </div>

                                <button type="submit" className="login-btn">Create Account</button>
                            </form>

                            <div className="auth-links">
                                <p>Already have an account? <a href="#" onClick={() => setIsLogin(true)} className="signup-link">Sign in here</a></p>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}
