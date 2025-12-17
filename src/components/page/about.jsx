import { Link } from "react-router-dom"
import "./about.css"

const About = () => {
    return (
        <div class="container">
            <h1>DonoxonSI</h1>
            <div class="subtitle">
                Uzun tumani uchun sun’iy intellekt yordamchi tizimi
            </div>

            <div class="card">
                <h2>📌 DonoxonSI nima?</h2>
                <p>
                    DonoxonSI — fuqarolarga tezkor va tushunarli javob berish,
                    davlat tashkilotlariga yo‘naltirish hamda murojaatlarni
                    qabul qilish uchun ishlab chiqilgan sun’iy intellekt tizimidir.
                </p>
            </div>

            <div class="card">
                <h2>⚙️ Asosiy imkoniyatlar</h2>
                <ul>
                    <li>Tabiiy tilda savol va javoblar</li>
                    <li>Tashkilotlar bo‘yicha aniqlashtirilgan javoblar</li>
                    <li>Murojaat qoldirish imkoniyati</li>
                    <li>Doimiy yangilanadigan bilimlar bazasi</li>
                </ul>
            </div>

            <div class="card">
                <h2>🔗 Foydali havolalar</h2>

                <div class="links">

                    <a href="https://www.facebook.com/uzunaxborotxizmati/" target="_blank" class="link-card">
                        <div class="link-title">Facebook</div>
                        <div class="link-desc">
                            Uzun tumani rasmiy Facebook sahifasi
                        </div>
                    </a>

                    <a href="https://www.instagram.com/uzuntumanhokimligi/" target="_blank" class="link-card">
                        <div class="link-title">Instagramm</div>
                        <div class="link-desc">
                            Uzun tumani rasmiy Instagram sahifasi
                        </div>
                    </a>

                    <a href="https://www.youtube.com/channel/UCaZlT5GpeEMu6y0Z6FGR01g" target="_blank" class="link-card">
                        <div class="link-title">YouTube</div>
                        <div class="link-desc">
                            Uzun tumani rasmiy YouTube sahifasi
                        </div>
                    </a>

                    <a href="https://gov.uz/uzun" target="_blank" class="link-card">
                        <div class="link-title">Web Sahifa</div>
                        <div class="link-desc">
                            Uzun tumani rasmiy Web sahifasi
                        </div>
                    </a>

                    <a href="https://t.me/uzun_ax_x" target="_blank" class="link-card">
                        <div class="link-title">Uzun tuman Telegram kanali</div>
                        <div class="link-desc">
                            Tuman faoliyati va yangiliklar
                        </div>
                    </a>
                </div>
            </div>

            <Link to={"/"} className="back">
                ← Chatga qaytish
            </Link>
        </div>
    )
}

export default About