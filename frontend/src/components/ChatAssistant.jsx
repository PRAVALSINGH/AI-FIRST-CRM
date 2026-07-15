import { useEffect, useRef, useState } from "react";
import { useDispatch } from "react-redux";
import { setCurrentInteraction } from "../redux/interactionSlice";
import API from "../services/api";


const ChatAssistant = () => {

    const dispatch = useDispatch();

    const [message, setMessage] = useState("");
    const [messages, setMessages] = useState([]);
    const [loading, setLoading] = useState(false);

    const chatEndRef = useRef(null);


    useEffect(() => {

        chatEndRef.current?.scrollIntoView({
            behavior: "smooth"
        });

    }, [messages]);



    const sendMessage = async () => {

        if (!message.trim()) return;


        const userText = message;


        setMessages(prev => [
            ...prev,
            {
                role: "user",
                text: userText
            }
        ]);


        setMessage("");
        setLoading(true);



        try {


            const res = await API.post("/chat", {
                message: userText
            });



            const aiResponse =
                res.data.response ||
                "No response received";



            setMessages(prev => [
                ...prev,
                {
                    role: "ai",
                    text: aiResponse
                }
            ]);



            console.log("CHAT RESPONSE:", res.data);



            if (
                res.data.success &&
                res.data.action === "fill_form"
            ) {


                dispatch(
    setCurrentInteraction({

        doctor_name:
            res.data.form_data?.doctor_name || "",

        interaction_mode:
            res.data.form_data?.interaction_mode || "Meeting",

        discussion:
            res.data.form_data?.discussion || "",

        follow_up_date:
            res.data.form_data?.follow_up_date || "",


        // AI DATA
        summary:
            res.data.summary || "",


        entities:
            res.data.entities || {
                doctor: "",
                disease: "",
                medicine: ""
            }

    })
);

            }



        }

        catch(error){

            console.log(error);


            setMessages(prev => [
                ...prev,
                {
                    role:"ai",
                    text:"Sorry, I am unable to process your request right now."
                }
            ]);

        }


        finally{

            setLoading(false);

        }


    };




    return (

        <div
            className="
            bg-white
            rounded-3xl
            shadow-xl
            border
            h-[calc(100vh-60px)]
            flex
            flex-col
            overflow-hidden
            "
        >



            {/* HEADER */}

            <div
                className="
                px-6
                py-5
                border-b
                bg-gradient-to-r
                from-blue-50
                to-teal-50
                "
            >

                <div className="flex items-center gap-4">


                    <div
                        className="
                        w-12
                        h-12
                        rounded-2xl
                        bg-gradient-to-r
                        from-blue-600
                        to-teal-500
                        flex
                        items-center
                        justify-center
                        text-white
                        text-xl
                        shadow-md
                        "
                    >
                        🤖
                    </div>



                    <div>

                        <h2
                            className="
                            text-lg
                            font-bold
                            text-gray-800
                            "
                        >
                            AI Interaction Assistant
                        </h2>


                        <div
                            className="
                            flex
                            items-center
                            gap-2
                            text-sm
                            text-gray-500
                            "
                        >

                            <span
                                className="
                                w-2
                                h-2
                                rounded-full
                                bg-green-500
                                "
                            />

                            AI Assistant Online

                        </div>


                    </div>


                </div>


            </div>





            {/* CHAT AREA */}


            <div
                className="
                flex-1
                overflow-y-auto
                px-6
                py-5
                space-y-5
                "
            >



            {
                messages.length === 0 &&

                <div
                    className="
                    h-full
                    flex
                    flex-col
                    items-center
                    justify-center
                    text-center
                    "
                >

                    <div
                        className="
                        text-5xl
                        mb-4
                        "
                    >
                        💬
                    </div>


                    <h3
                        className="
                        font-semibold
                        text-gray-700
                        "
                    >
                        Start describing HCP interaction
                    </h3>


                    <p
                        className="
                        text-sm
                        text-gray-400
                        mt-2
                        max-w-xs
                        "
                    >
                        Example: "Met Dr Sharma and discussed diabetes treatment..."
                    </p>


                </div>

            }




            {
                messages.map((msg,index)=>(


                    <div
                        key={index}
                        className={`
                        flex
                        ${msg.role==="user"
                            ?"justify-end"
                            :"justify-start"}
                        `}
                    >


                        <div
                            className={`
                            flex
                            gap-3
                            max-w-[85%]
                            items-start
                            `}
                        >


                        {
                            msg.role==="ai" &&

                            <div
                                className="
                                w-8
                                h-8
                                rounded-xl
                                bg-blue-100
                                flex
                                items-center
                                justify-center
                                "
                            >
                                🤖
                            </div>

                        }




                        <div
                            className={`
                            px-4
                            py-3
                            rounded-2xl
                            text-sm
                            leading-relaxed
                            shadow-sm

                            ${
                            msg.role==="user"

                            ?

                            "bg-blue-600 text-white rounded-br-md"

                            :

                            "bg-gray-100 text-gray-800 rounded-bl-md"

                            }

                            `}
                        >

                            {msg.text}


                        </div>



                        </div>


                    </div>


                ))
            }





            {
                loading &&

                <div
                    className="
                    flex
                    items-center
                    gap-3
                    "
                >

                    <div
                        className="
                        w-8
                        h-8
                        rounded-xl
                        bg-blue-100
                        flex
                        items-center
                        justify-center
                        "
                    >
                        🤖
                    </div>


                    <div
                        className="
                        bg-gray-100
                        px-4
                        py-3
                        rounded-2xl
                        text-sm
                        text-gray-500
                        "
                    >

                        AI is thinking...

                    </div>


                </div>

            }


            <div ref={chatEndRef}/>


            </div>





            {/* INPUT */}


            <div
                className="
                p-5
                border-t
                bg-gray-50
                "
            >


                <div
                    className="
                    flex
                    gap-3
                    bg-white
                    rounded-2xl
                    border
                    p-2
                    shadow-sm
                    "
                >


                <input

                    value={message}

                    onChange={(e)=>setMessage(e.target.value)}

                    onKeyDown={(e)=>{

                        if(e.key==="Enter")
                            sendMessage();

                    }}

                    placeholder="Describe HCP interaction..."

                    className="
                    flex-1
                    px-4
                    outline-none
                    text-sm
                    "

                />



                <button

                    onClick={sendMessage}

                    disabled={loading}

                    className="
                    bg-gradient-to-r
                    from-blue-600
                    to-teal-500
                    text-white
                    px-6
                    py-2
                    rounded-xl
                    font-medium
                    hover:scale-105
                    transition
                    disabled:opacity-50
                    "

                >

                    Send

                </button>


                </div>


            </div>



        </div>

    );

};


export default ChatAssistant;