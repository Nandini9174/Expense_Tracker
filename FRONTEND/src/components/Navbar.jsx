import "./Navbar.css";

export default function Navbar() {
    return (
        <header className="navbar">
            <div className="container navbar-inner">
                <h2 className="logo">💰 SpendWise</h2>
                <nav>
                    <a href="#features">Features</a>
                    <a href="#how">How it works</a>
                    <a href="#cta" className="btn">Get Started</a>
                </nav>
            </div>
        </header>
    );
}