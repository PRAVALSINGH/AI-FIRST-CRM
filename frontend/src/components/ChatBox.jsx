import { useState } from "react";
import API from "../services/api";

const ChatBox = () => {

    const [message, setMessage] = useState("");
    const [chats, setChats] = useState([]);
    const [loading, setLoading] = useState(false);


    const sendMessage = async () => {

        if (!message.trim()) return;

        const userMessage = {
            role: "user",
            text: message
        };

        setChats(prev => [...prev, userMessage]);

        setLoading(true);


        try {

            const res = await API.post("/chat", {
                message: message
            });


            const aiMessage = {
                role: "ai",
                text: res.data.response || JSON.stringify(res.data)
            };


            setChats(prev => [...prev, aiMessage]);


        } catch(error){

            setChats(prev => [
                ...prev,
                {
                    role:"ai",
                    text:"Something went wrong"
                }
            ]);

        }


        setMessage("");
        setLoading(false);
    }



    return (

        <div className="chat-container">

            <h1>
                AI Interaction Assistant
            </h1>


            <div className="chat-box">

                {
                    chats.map((chat,index)=>(

                        <div 
                        key={index}
                        className={chat.role}
                        >

                            {chat.text}

                        </div>

                    ))
                }


                {
                    loading &&
                    <div className="ai">
                        Thinking...
                    </div>
                }

            </div>



            <div className="input-area">

                <textarea
                value={message}
                onChange={(e)=>setMessage(e.target.value)}
                placeholder="Type interaction..."
                />


                <button onClick={sendMessage}>
                    Send
                </button>

            </div>


        </div>

    )
}


export default ChatBox;