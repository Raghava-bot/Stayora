import { useState } from "react";
import API_BASE_URL from "../api/api";

function AITest() {
    const [message, setMessage] = useState(
        "Suggest some tourist places to visit in Araku Valley."
    );

    const [answer, setAnswer] = useState("");
    const [loading, setLoading] = useState(false);

    const testAI = async () => {
        try {
            setLoading(true);
            setAnswer("");

            const response = await fetch(`${API_BASE_URL}/ai/chat`, {
                method: "POST",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ message })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "AI request failed");
            }

            setAnswer(data.data.answer);

        } catch (error) {
            console.error("AI Test Error:", error);
            setAnswer(error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ padding: "30px" }}>
            <h2>Stayora AI Test</h2>

            <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows="4"
                style={{ width: "100%", maxWidth: "500px" }}
            />

            <br /><br />

            <button onClick={testAI} disabled={loading}>
                {loading ? "Generating..." : "Ask AI"}
            </button>

            <h3>AI Response</h3>
            <p style={{ whiteSpace: "pre-wrap" }}>{answer}</p>
        </div>
    );
}

export default AITest;