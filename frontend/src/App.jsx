import InteractionForm from "./components/InteractionForm";
import ChatAssistant from "./components/ChatAssistant";
import InteractionHistory from "./components/InteractionHistory";


function App(){


    return (

        <div className="min-h-screen bg-gray-100">


            {/* Navbar */}

           






            <main
            className="
            max-w-7xl
            mx-auto
            px-6
            py-8
            "
            >




                <div
                className="
                grid
                grid-cols-12
                gap-6
                "
                >



                    {/* LEFT PANEL */}

                    <div
                    className="
                    col-span-7
                    space-y-6
                    "
                    >



                        <InteractionForm />


                        <InteractionHistory />


                    </div>







                    {/* RIGHT PANEL */}


                    <div
                    className="
                    col-span-5
                    "
                    >


                        <div
                        className="
                        sticky
                        top-6
                        "
                        >


                            <ChatAssistant />


                        </div>


                    </div>





                </div>



            </main>



        </div>

    )

}


export default App;