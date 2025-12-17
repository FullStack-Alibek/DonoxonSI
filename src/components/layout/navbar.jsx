import "../../index.css"
import Logo from "../../assets/logo.png"
import { useEffect, useState } from "react";
import { Link } from "react-router-dom"

const Navbar = () => {
    const [theme, setTheme] = useState("dark")
    const [isOpen, setIsOpen] = useState(false)

    const openModal = () => setIsOpen(true)
    const closeModal = () => setIsOpen(false)

    const handleSubmit = (e) => {
        e.preventDefault();
        alert("Murojaat yuborildi!")
        closeModal()
    }

    useEffect(() => {
        const savedTheme = localStorage.getItem("theme") || "dark"
        setTheme(savedTheme)
        document.documentElement.setAttribute("data-theme", savedTheme)
    }, [])

    useEffect(() => {
        document.documentElement.setAttribute("data-theme", theme)
        localStorage.setItem("theme", theme)
    }, [theme])

    const toggleTheme = () => {
        setTheme((prev) => (prev === "dark" ? "light" : "dark"))
    }

    return (
        <div class="header">
            <div class="header-left">
                <div class="logo">
                    <img src={Logo} alt="DonoxonSI Logo" />
                    <span class="logo-text" style={{ display: "none" }}>D</span>
                </div>
                <div class="header-info">
                    <h1>DonoxonSI</h1>
                    <p>Sun'iy intellekt yordamchi</p>
                </div>
            </div>

            <div class="header-right">
                <button class="request-btn" id="openRequestBtn" aria-label="Murojaat qoldirish" onClick={openModal}>
                    <svg viewBox="0 0 24 24" fill="currentColor">
                        <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                    </svg>
                </button>

                <Link to={"/about"}>
                    <button class="about-btn about-badge" id="aboutBtn">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <circle cx="12" cy="12" r="9" />
                            <line x1="12" y1="11" x2="12" y2="16" />
                            <circle cx="12" cy="8" r="1" />
                        </svg>
                    </button>
                </Link>

                <button class="theme-toggle" id="themeToggle" aria-label="Rejimni o'zgartirish" onClick={toggleTheme}>
                    {theme === "dark" ? (
                        <svg class="sun-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <circle cx="12" cy="12" r="4" />
                            <path d="M12 2v2" />
                            <path d="M12 20v2" />
                            <path d="m4.93 4.93 1.41 1.41" />
                            <path d="m17.66 17.66 1.41 1.41" />
                            <path d="M2 12h2" />
                            <path d="M20 12h2" />
                            <path d="m6.34 17.66-1.41 1.41" />
                            <path d="m19.07 4.93-1.41 1.41" />
                        </svg>
                    ) : (
                        <svg class="moon-icon" style={{ display: 'none' }} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
                        </svg>
                    )}
                </button>
            </div>
            {isOpen && (
                <div className="modal-overlay" id="requestModal">
                    <div className="modal">
                        <div className="modal-header">
                            <h2 className="modal-title">
                                <svg viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                                </svg>
                                Murojaat qoldirish
                            </h2>
                            <button onClick={closeModal} className="modal-close" id="closeModal">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                    <line x1="18" y1="6" x2="6" y2="18" />
                                    <line x1="6" y1="6" x2="18" y2="18" />
                                </svg>
                            </button>
                        </div>

                        <div id="alertContainer"></div>

                        <form id="requestForm" onSubmit={handleSubmit}>
                            <div className="form-group">
                                <label className="form-label">Ism-Familiya</label>
                                <input type="text" className="form-input" id="fullName" placeholder="Masalan: Alisher Navoiy" required />
                            </div>

                            <div className="form-group">
                                <label className="form-label">Telefon raqam</label>
                                <input type="tel" className="form-input" id="phoneNumber" placeholder="+998 90 123 45 67" required />
                            </div>

                            <div className="form-group">
                                <label className="form-label">Tashkilot bo‘limi</label>
                                <select className="form-input" id="organization" required>
                                    <option value="">Tashkilotni tanlang</option>


                                    <option value="super_admin">
                                        Umumiy
                                    </option>
                                    <option value="court">
                                        Sud
                                    </option>
                                    <option value="internal">
                                        Ichki ishlar
                                    </option>
                                    <option value="foreign">
                                        Tashqi ishlar
                                    </option>
                                    <option value="environment">
                                        Tabiat atrof-muhit
                                    </option>

                                </select>
                            </div>

                            <div className="form-group">
                                <label className="form-label">Xabaringiz</label>
                                <textarea className="form-textarea" id="requestText" placeholder="Murojaat yoki so'rovingizni yozing..." required></textarea>
                            </div>

                            <button type="submit" className="form-submit" id="submitBtn">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                    <line x1="22" y1="2" x2="11" y2="13" />
                                    <polygon points="22 2 15 22 11 13 2 9 22 2" />
                                </svg>
                                Yuborish
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    )
}

export default Navbar