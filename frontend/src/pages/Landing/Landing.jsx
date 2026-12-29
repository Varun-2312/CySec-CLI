import {useNavigate} from "react-router-dom";
import {createSession} from "../../api/api"

import "./Landing.css";
import FeatureCard from "../../components/FeatureCard/FeatureCard";

function Landing() {

    const navigate = useNavigate();

    async function handleStartLearning() {
        try{
            const session = await createSession();

            sessionStorage.setItem(
                "session_id",
                session.session_id
            );

            navigate("/workspace");
        }

        catch {
            console.error("Unable to start a learning session.");
        }
    }

    return (

        <main className="landing">

            <div className="logo" aria-hidden="true">&gt;_</div>

            <h1 className="title">
                CySec CLI Learning Platform
            </h1>

            <p className="subtitle">
                Mentor Guided Cybersecurity Educational Tool
            </p>

            <section className="features">

                <FeatureCard title="Interactive Command Builder" />

                <FeatureCard title="17 Tool Guides and Examples" />

                <FeatureCard title="AI Mentor tuned for Cybersecurity Learning" />

            </section>

            <input
                className="learner-id"
                type="text"
                placeholder="Enter Learner ID"
            />

            <section className="actions">

                <button className="primary-btn" onClick={handleStartLearning}>
                    Start Learning
                </button>

                <button className="secondary-btn">
                    Resume Learning
                </button>

            </section>
        </main>
    );
}

export default Landing;
