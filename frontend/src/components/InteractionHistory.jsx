import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import API from "../services/api";
import { setInteractions } from "../redux/interactionSlice";

import EditInteraction from "./EditInteraction";


const InteractionHistory = () => {


    const [selectedInteraction, setSelectedInteraction] = useState(null);


    const dispatch = useDispatch();


    const interactions = useSelector(
        state => state.interaction.interactions
    );




    const fetchInteractions = async()=>{

        try{

            const res = await API.get("/interactions");

            dispatch(
                setInteractions(res.data)
            );

        }

        catch(error){

            console.log(error);

        }

    };




    useEffect(()=>{

        fetchInteractions();

    },[]);




    return (

        <div
        className="
        bg-white
        rounded-3xl
        shadow-xl
        border
        p-8
        mt-8
        "
        >



            {/* HEADER */}

            <div
            className="
            flex
            justify-between
            items-center
            mb-8
            "
            >


                <div
                className="
                flex
                items-center
                gap-4
                "
                >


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
                    "
                    >

                    📋

                    </div>



                    <div>


                    <h3
                    className="
                    text-2xl
                    font-bold
                    text-gray-800
                    "
                    >

                    Interaction History

                    </h3>


                    <p
                    className="
                    text-sm
                    text-gray-500
                    mt-1
                    "
                    >

                    Track previous HCP engagements

                    </p>


                    </div>


                </div>





                <div
                className="
                bg-blue-50
                text-blue-700
                px-4
                py-2
                rounded-xl
                font-semibold
                text-sm
                "
                >

                {interactions.length} Records

                </div>



            </div>







            {
                interactions.length===0 ?


                (

                <div
                className="
                flex
                flex-col
                items-center
                justify-center
                py-16
                text-center
                "
                >

                    <div className="text-5xl mb-4">

                    📭

                    </div>


                    <h4
                    className="
                    font-semibold
                    text-gray-700
                    "
                    >

                    No interactions yet

                    </h4>


                    <p
                    className="
                    text-gray-400
                    text-sm
                    mt-2
                    "
                    >

                    Your logged HCP interactions will appear here

                    </p>


                </div>

                )


                :


                (

                <div
                className="
                space-y-5
                "
                >


                {
                    interactions.map(item=>(


                    <div
                    key={item.id}
                    className="
                    border
                    rounded-2xl
                    p-6
                    hover:shadow-lg
                    transition
                    bg-gradient-to-r
                    from-white
                    to-gray-50
                    "
                    >



                        {/* TOP */}


                        <div
                        className="
                        flex
                        justify-between
                        items-start
                        "
                        >



                            <div
                            className="
                            flex
                            gap-4
                            "
                            >


                                <div
                                className="
                                w-12
                                h-12
                                rounded-full
                                bg-blue-100
                                flex
                                items-center
                                justify-center
                                text-blue-700
                                font-bold
                                "
                                >

                                {
                                    item.doctor_name
                                    ?.charAt(0)
                                    ?.toUpperCase()
                                }

                                </div>



                                <div>

                                <h4
                                className="
                                text-lg
                                font-bold
                                text-gray-800
                                "
                                >

                                {item.doctor_name}

                                </h4>



                                <p
                                className="
                                text-sm
                                text-gray-500
                                mt-1
                                "
                                >

                                Healthcare Professional

                                </p>


                                </div>



                            </div>





                            <span
                            className="
                            bg-blue-100
                            text-blue-700
                            px-4
                            py-1
                            rounded-full
                            text-sm
                            font-medium
                            "
                            >

                            {item.interaction_mode}

                            </span>


                        </div>







                        {/* DISCUSSION */}


                        <div
                        className="
                        mt-5
                        bg-gray-100
                        rounded-xl
                        p-4
                        "
                        >


                            <p
                            className="
                            text-sm
                            text-gray-700
                            leading-relaxed
                            "
                            >

                            {item.discussion}

                            </p>


                        </div>








                        {/* FOOTER */}


                        <div
                        className="
                        flex
                        justify-between
                        items-center
                        mt-5
                        "
                        >


                            <div
                            className="
                            text-sm
                            "
                            >

                            <span className="text-gray-500">
                            Follow Up:
                            </span>


                            <span
                            className="
                            ml-2
                            font-semibold
                            text-teal-600
                            "
                            >

                            {item.follow_up_date || "Not scheduled"}

                            </span>


                            </div>





                            <button

                            onClick={()=>setSelectedInteraction(item)}

                            className="
                            bg-gray-900
                            text-white
                            px-5
                            py-2
                            rounded-xl
                            hover:bg-black
                            transition
                            "

                            >

                            Edit

                            </button>



                        </div>






                        {
                        selectedInteraction?.id===item.id &&

                        <div className="mt-5">


                        <EditInteraction

                        interaction={item}

                        closeEdit={()=>setSelectedInteraction(null)}

                        />


                        </div>

                        }



                    </div>


                    ))

                }


                </div>

                )

            }



        </div>

    );

};


export default InteractionHistory;