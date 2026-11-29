import { useState } from "react";
import "./CTA.css";

export default function CTA() {
    const [email, setEmail] = useState("");
    const [sent, setSent] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Email:", email); // later: send to your backend
        setSent(true);
        setEmail("");
    };

    return (
        <section id="cta" className="cta">
            <div className="container">
                <h2>Ready to take control of your money?</h2>
                {sent ? (
                    <p>🎉 Thanks! We'll be in touch.</p>
                ) : (
                    <form onSubmit={handleSubmit}>
                        <input
                            type="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                        <button className="btn" type="submit">Join Free</button>
                    </form>
                )}
            </div>
        </section>
    );
}