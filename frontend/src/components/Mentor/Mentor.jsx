import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

import { useState, useRef } from "react";
import { mentorChat } from "../../api/api";


function Mentor({height}) {

    const chatRef = useRef(null);
    const [messages,setMessages] = useState([
        {
            role:"assistant",
            content:"Heyy! I'm SecBud.\nAsk me anything about your learning process."
        }
    ]);

    const [loading,setLoading] = useState(false);

    const [input,setInput] = useState("");

    async function sendMessage() {

        if(!input.trim()) return;

        setLoading(true);

        const userMessage = input;

        setMessages(prev => [
            ...prev,
            {
                role:"user",
                content:userMessage
            }
        ]);

        setInput("");

        try{
            const sessionId = sessionStorage.getItem("session_id");
            const response = await mentorChat(sessionId,userMessage);

            setMessages(prev => [
                ...prev,
                {
                    role:"assistant",
                    content:""
                }
            ]);

            await typeMessage(response.response);

            setLoading(false);
        }

        catch {
            setMessages(prev => [
                ...prev,
                {
                    role:"assistant",
                    content:"Sorry, mentor not reachable."
                }
            ]);
            setLoading(false);
        }


    }

    async function typeMessage(text) {

        let current = "";

        for(const letter of text){
            current+=letter;
            setMessages(prev => {
                const updated = [...prev];
                updated[updated.length-1]={
                    ...updated[updated.length - 1],
                    content:current
                };

                return updated;
            });

            await new Promise(resolve =>
                setTimeout(resolve,15)
            );
        }

    }

    function handleKeyDown(e){
        if (e.key === "Enter"){
            sendMessage();
        }
    }

    return (
        <section className="mentor" style={{height}}>

            <div className="mentor-header">
                SecBud Mentor
            </div>

            <div className="chat" ref={chatRef}>

                {messages.map((message,index) => (
                    <div
                        key={index}
                        className={
                            message.role === "user"
                                ? "user-message"
                                : "mentor-message"
                        }
                    >
                        {message.role === "assistant" ? (
                            <ReactMarkdown remarkPlugins = {[remarkGfm]}>
                                {message.content}
                            </ReactMarkdown>
                        ) : (
                            message.content
                        )}
                    </div>
                ))}
            </div>

            <div className="chat-input">
                <input
                    type="text"
                    placeholder="Ask SecBud..."
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    disabled={loading}
                />

                <button onClick={sendMessage} disabled={loading}>{loading ? "...":"➜"}</button>
            </div>

        </section>
    );
}

export default Mentor;
