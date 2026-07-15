import { useState } from "react";
import { useDispatch } from "react-redux";

import API from "../services/api";
import { setInteractions } from "../redux/interactionSlice";


const EditInteraction = ({ interaction, closeEdit }) => {


    const dispatch = useDispatch();


    const [formData,setFormData] = useState({

        doctor_name: interaction.doctor_name,

        interaction_mode: interaction.interaction_mode,

        discussion: interaction.discussion,

        follow_up_date: interaction.follow_up_date || ""

    });



    const handleChange = (e)=>{

        setFormData({

            ...formData,

            [e.target.name]: e.target.value

        });

    };



    const handleUpdate = async(e)=>{

        e.preventDefault();


        try{


            await API.put(
                `/edit-interaction/${interaction.id}`,
                formData
            );


            const res = await API.get(
                "/interactions"
            );


            dispatch(
                setInteractions(res.data)
            );


            alert("Interaction updated successfully");


            closeEdit();



        }
        catch(error){

            console.log(error);

            alert("Update failed");

        }


    };



    return (

        <div className="bg-white border rounded-xl p-6 mt-5">


            <h3 className="text-lg font-semibold mb-5">

                Edit Interaction

            </h3>



            <form 
            onSubmit={handleUpdate}
            className="space-y-4"
            >



                <input

                name="doctor_name"

                value={formData.doctor_name}

                onChange={handleChange}

                className="w-full border rounded-lg px-4 py-3"

                />



                <input

                name="interaction_mode"

                value={formData.interaction_mode}

                onChange={handleChange}

                className="w-full border rounded-lg px-4 py-3"

                />



                <textarea

                name="discussion"

                value={formData.discussion}

                onChange={handleChange}

                rows="4"

                className="w-full border rounded-lg px-4 py-3"

                />



                <input

                type="date"

                name="follow_up_date"

                value={formData.follow_up_date}

                onChange={handleChange}

                className="w-full border rounded-lg px-4 py-3"

                />



                <div className="flex gap-3">


                    <button

                    className="bg-blue-600 text-white px-5 py-2 rounded-lg"

                    >

                        Update Interaction

                    </button>



                    <button

                    type="button"

                    onClick={closeEdit}

                    className="bg-gray-200 px-5 py-2 rounded-lg"

                    >

                        Cancel

                    </button>


                </div>



            </form>


        </div>

    )

}


export default EditInteraction;