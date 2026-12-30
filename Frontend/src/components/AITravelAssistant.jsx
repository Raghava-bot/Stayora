import { useState, useRef, useEffect } from "react";
import ReactMarkdown from "react-markdown";
import API_BASE_URL from "../api/api";
import "./AITravelAssistant.css";

const suggestions = [
    "Plan a 2-day trip to Araku Valley",
    "Suggest tourist places near Hyderabad",
    "Best destinations for a family trip",
    "Find accommodations near Hampi"
];

function AITravelAssistant() {
    const [messages, setMessages] = useState([
        {
            role: "assistant",
            content: "Hello! I'm Stayora AI. I can help you discover destinations, find accommodations and plan your next trip. Where would you like to go?"
        }
    ]);

    const [input, setInput] = useState("");
    const [loading, setLoading] = useState(false);

    const messagesEndRef = useRef(null);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({
            behavior: "smooth"
        });
    }, [messages, loading]);

    // Send message to AI
    const sendMessage = async (text = input) => {
        const userMessage = text.trim();

        if (!userMessage || loading) return;

        // Get previous conversation history
        const history = messages
            .slice(1)
            .slice(-10)
            .map(({ role, content }) => ({
                role,
                content
            }));

        setMessages(prev => [
            ...prev,
            {
                role: "user",
                content: userMessage
            }
        ]);

        setInput("");
        setLoading(true);

        try {
            const response = await fetch(`${API_BASE_URL}/ai/chat`, {
                method: "POST",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    message: userMessage,
                    history
                })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message || "Unable to get AI response"
                );
            }

            setMessages(prev => [
                ...prev,
                {
                    role: "assistant",
                    content: data.data.answer
                }
            ]);

        } catch (error) {
            setMessages(prev => [
                ...prev,
                {
                    role: "assistant",
                    content: error.message ||
                        "Something went wrong. Please try again."
                }
            ]);
        } finally {
            setLoading(false);
        }
    };
    const clearConversation = () => {
    if (loading) return;

    const confirmClear = window.confirm(
        "Are you sure you want to clear this conversation?"
    );

    if (!confirmClear) return;

    setMessages([
        {
            role: "assistant",
            content: "Hello! I'm Stayora AI. I can help you discover destinations, find accommodations and plan your next trip. Where would you like to go?"
        }
    ]);

    setInput("");
};

    // Handle form submission
    const handleSubmit = (e) => {
        e.preventDefault();
        sendMessage();
    };

    // Enter to send, Shift + Enter for new line
    const handleKeyDown = (e) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    };

    return (
        <div className="stayora-ai">

            {/* Header */}
            <div className="ai-header">

                <div className="ai-header-icon">âœ¦</div>

                <div>
                    <h2>Stayora AI</h2>
                    <p>Your personal travel assistant</p>
                </div>

                <span className="ai-status">
                    <span></span>
                    AI Online
                </span>
                <button
    className="ai-clear-btn"
    onClick={clearConversation}
    disabled={loading || messages.length === 1}
    title="Clear conversation"
>
    â†» New Chat
</button>

            </div>

            <div className="ai-chat-area">

                {/* Welcome Section */}
                <div className="ai-welcome">

                    <div className="ai-welcome-icon">âœ¦</div>

                    <h1>Where would you like to explore?</h1>

                    <p>
                        Discover destinations, explore accommodations
                        and create your perfect travel plan.
                    </p>

                </div>

                {/* Suggested Questions */}
                <div className="ai-suggestions">

                    {suggestions.map((suggestion, index) => (
                        <button
                            key={index}
                            onClick={() => sendMessage(suggestion)}
                            disabled={loading}
                        >
                            {suggestion}
                        </button>
                    ))}

                </div>

                {/* Chat Messages */}
                <div className="ai-messages">

                    {messages.map((message, index) => (

                        <div
                            key={index}
                            className={`ai-message ${message.role}`}
                        >

                            {message.role === "assistant" && (
                                <div className="ai-avatar">âœ¦</div>
                            )}

                            <div className="ai-message-content">

                                {message.role === "assistant" ? (

                                    <div className="ai-markdown">
                                        <ReactMarkdown
                                            components={{
                                                a: ({ node, ...props }) => (
                                                    <a
                                                        {...props}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                    />
                                                )
                                            }}
                                        >
                                            {message.content}
                                        </ReactMarkdown>
                                    </div>

                                ) : (
                                    message.content
                                )}

                            </div>

                        </div>

                    ))}

                    {/* Typing Indicator */}
                    {loading && (
                        <div className="ai-message assistant">

                            <div className="ai-avatar">âœ¦</div>

                            <div className="ai-typing">
                                <span></span>
                                <span></span>
                                <span></span>
                            </div>

                        </div>
                    )}

                    <div ref={messagesEndRef}></div>

                </div>

            </div>

            {/* Input Area */}
            <form
                className="ai-input-area"
                onSubmit={handleSubmit}
            >

                <textarea
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Ask me about destinations, trips or accommodations..."
                    rows="1"
                    disabled={loading}
                />

                <button
                    type="submit"
                    disabled={!input.trim() || loading}
                >
                    âž¤
                </button>

            </form>

            <p className="ai-disclaimer">
                Stayora AI can make mistakes. Verify important travel and booking details.
            </p>

        </div>
    );
}

export default AITravelAssistant;