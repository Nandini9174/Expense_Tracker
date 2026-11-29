import "./Features.css";

const features = [
    { icon: "📝", title: "Quick Entry", desc: "Add an expense in under 5 seconds." },
    { icon: "📊", title: "Visual Reports", desc: "Charts that show spending by category." },
    { icon: "🎯", title: "Budget Goals", desc: "Set monthly limits and get alerts." },
    { icon: "🔒", title: "Secure & Private", desc: "Your data stays yours." },
];

export default function Features() {
    return (
        <section id="features" className="features">
            <div className="container">
                <h2>Everything you need</h2>
                <div className="grid">
                    {features.map((f) => (
                        <div className="card" key={f.title}>
                            <span className="icon">{f.icon}</span>
                            <h3>{f.title}</h3>
                            <p>{f.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}