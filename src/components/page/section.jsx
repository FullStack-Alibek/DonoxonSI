import "../../index.css"

const Section = () => {
    return (
        <div className="section">
            <div className="section__child">
                <h1 className="section__title">Assalomu alaykum 👋</h1>
                <p className="section__subtitle">Men DonoxonSI — Uzun tumani bo'yicha yordamchiman.</p>

                <h2 className="section__h2">📌 Siz:</h2>
                <ul className="section__ol">
                    <li>Hokimiyat</li>
                    <li>Tashkilotlar</li>
                    <li>Xizmatlar</li>
                    <li>Murojaatlar</li>
                </ul>

                <p className="section__paragraph">bo'yicha savol berishingiz mumkin.</p>

                <h3 className="section__h3">Savolingizni yozing 🙂</h3>
            </div>
        </div>
    )
}

export default Section