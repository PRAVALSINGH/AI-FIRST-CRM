import { useDispatch, useSelector } from "react-redux";
import { setMode } from "../redux/interactionSlice";


const ModeSelector = () => {


    const dispatch = useDispatch();

    const mode = useSelector(
        state => state.interaction.mode
    );



    return (

        <div className="flex gap-4 bg-white p-2 rounded-xl shadow-sm w-fit">


            <button

            onClick={()=>dispatch(setMode("form"))}

            className={`px-6 py-3 rounded-lg font-medium ${
                mode==="form"
                ?
                "bg-blue-600 text-white"
                :
                "bg-gray-100"
            }`}
            
            >

                Structured Form

            </button>



            <button

            onClick={()=>dispatch(setMode("chat"))}

            className={`px-6 py-3 rounded-lg font-medium ${
                mode==="chat"
                ?
                "bg-blue-600 text-white"
                :
                "bg-gray-100"
            }`}

            >

                AI Chat Assistant

            </button>


        </div>

    )

}


export default ModeSelector;