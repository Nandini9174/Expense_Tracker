import "./Hero.css";

export default function Hero() {
    return (
        <section className="hero">
            <div className="container hero-inner">
                <div className="hero-text">
                    <h1>Track every rupee. <span>Save more.</span></h1>
                    <p>Log expenses, set budgets, and see where your money goes, all in one simple app.</p>
                    <a href="#cta" className="btn">Start Tracking Free</a>
                </div>
                <div className="hero-card">
                    <p>This month</p>
                    <h3>₹24,580 spent</h3>
                    <div className="bar"><div style={{ width: "68%" }} /></div>
                    <small>68% of ₹36,000 budget</small>
                </div>
            </div>
        </section>
    );
}