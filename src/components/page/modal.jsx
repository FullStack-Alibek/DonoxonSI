import "../../index.css"

const Modal = () => {
    return (
        <div>
            {/* <div class="page-loader" id="pageLoader">
                <div class="loader-logo">
                    <img src="logo.png" alt="DonoxonSI" />
                </div>
                <span class="loader"></span>
                <div class="loader-text">Yuklanmoqda...</div>
            </div> */}

            <div class="modal-overlay" id="requestModal">
                <div class="modal">
                    <div class="modal-header">
                        <h2 class="modal-title">
                            <svg viewBox="0 0 24 24" fill="currentColor">
                                <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                            </svg>
                            Murojaat qoldirish
                        </h2>
                        <button class="modal-close" id="closeModal">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <line x1="18" y1="6" x2="6" y2="18" />
                                <line x1="6" y1="6" x2="18" y2="18" />
                            </svg>
                        </button>
                    </div>

                    <div id="alertContainer"></div>

                    <form id="requestForm">
                        <div class="form-group">
                            <label class="form-label">Ism-Familiya</label>
                            <input type="text" class="form-input" id="fullName" placeholder="Masalan: Alisher Navoiy" required />
                        </div>

                        <div class="form-group">
                            <label class="form-label">Telefon raqam</label>
                            <input type="tel" class="form-input" id="phoneNumber" placeholder="+998 90 123 45 67" required />
                        </div>

                        <div class="form-group">
                            <label class="form-label">Tashkilot bo'limi</label>
                            <select class="form-input" id="organization" required>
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

                        <div class="form-group">
                            <label class="form-label">Xabaringiz</label>
                            <textarea class="form-textarea" id="requestText" placeholder="Murojaat yoki so'rovingizni yozing..." required></textarea>
                        </div>

                        <button type="submit" class="form-submit" id="submitBtn">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <line x1="22" y1="2" x2="11" y2="13" />
                                <polygon points="22 2 15 22 11 13 2 9 22 2" />
                            </svg>
                            Yuborish
                        </button>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default Modal