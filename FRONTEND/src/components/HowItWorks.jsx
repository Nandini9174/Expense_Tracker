import "./HowItWorks.css";

const steps = ["Sign up for free", "Add your expenses", "See insights & save"];

export default function HowItWorks() {
    return (
        <section id="how" className="how">
            <div className="container">
                <h2>How it works</h2>
                <div className="steps">
                    {steps.map((s, i) => (
                        <div className="step" key={s}>
                            <div className="num">{i + 1}</div>
                            <p>{s}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}