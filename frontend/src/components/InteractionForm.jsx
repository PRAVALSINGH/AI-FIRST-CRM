import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  addInteraction,
  clearCurrentInteraction,
} from "../redux/interactionSlice";
import API from "../services/api";


const InteractionForm = () => {


  const dispatch = useDispatch();


  const currentInteraction = useSelector(
    (state) => state.interaction.currentInteraction
  );


  const today = new Date().toISOString().split("T")[0];



  const [formData,setFormData] = useState({

    doctor_name:"",
    interaction_mode:"Meeting",
    discussion:"",
    follow_up_date:""

  });



  useEffect(()=>{

    if(!currentInteraction) return;


    setFormData(prev=>({
      ...prev,
      ...currentInteraction
    }));

  },[currentInteraction]);




  const handleChange=(e)=>{

    setFormData(prev=>({

      ...prev,
      [e.target.name]:e.target.value

    }));

  };


console.log("FORM DATA:", formData);

 const handleSubmit = async (e) => {

    e.preventDefault();


    if (!formData.doctor_name || !formData.discussion) {

        alert("Doctor name and discussion are required.");
        return;

    }


    try {


        const payload = {

            ...formData,

            // empty date ko null bhejna
            follow_up_date:
                formData.follow_up_date === ""
                    ? null
                    : formData.follow_up_date

        };



        console.log("SUBMIT DATA:", payload);



        const res = await API.post(
            "/log-interaction",
            payload
        );



        dispatch(
            addInteraction(
                res.data.data || res.data
            )
        );



        dispatch(
            clearCurrentInteraction()
        );



        alert("Interaction logged successfully.");



        setFormData({

            doctor_name:"",
            interaction_mode:"Meeting",
            discussion:"",
            follow_up_date:""

        });



    }

    catch(error){


        console.log(
            "ERROR RESPONSE:",
            error.response?.data
        );


        alert(
            JSON.stringify(
                error.response?.data
            )
        );


    }


};





return (

<div
className="
bg-white
rounded-3xl
shadow-xl
border
p-8
"
>



{/* HEADER */}

<div className="mb-8">


<div className="flex items-center gap-4">


<div
className="
w-12
h-12
rounded-2xl
bg-gradient-to-r
from-teal-500
to-blue-600
flex
items-center
justify-center
text-white
text-xl
"
>
📝
</div>


<div>

<h2
className="
text-2xl
font-bold
text-gray-800
"
>
Log HCP Interaction
</h2>


<p
className="
text-gray-500
text-sm
mt-1
"
>
Capture healthcare professional engagement details
</p>


</div>


</div>



{
currentInteraction?.doctor_name &&

<div
className="
mt-5
flex
items-center
gap-2
bg-green-50
border
border-green-200
rounded-xl
px-4
py-3
text-green-700
text-sm
font-medium
"
>

🤖
AI Assistant populated interaction details

</div>

}


</div>





<form
onSubmit={handleSubmit}
className="space-y-7"
>




{/* BASIC DETAILS */}

<div
className="
grid
grid-cols-2
gap-6
"
>


<div>

<label className="text-sm font-semibold text-gray-700">

HCP Name

</label>


<input

name="doctor_name"

value={formData.doctor_name}

onChange={handleChange}

placeholder="Enter doctor name"

className="
mt-2
w-full
border
rounded-xl
px-4
py-3
outline-none
focus:ring-2
focus:ring-teal-500
transition
"

 />

</div>





<div>

<label className="text-sm font-semibold text-gray-700">

Interaction Type

</label>



<select

name="interaction_mode"

value={formData.interaction_mode}

onChange={handleChange}

className="
mt-2
w-full
border
rounded-xl
px-4
py-3
outline-none
focus:ring-2
focus:ring-teal-500
"

>


<option>Meeting</option>
<option>Call</option>
<option>Email</option>
<option>Virtual Meeting</option>


</select>


</div>


</div>







{/* DATE */}

<div
className="
grid
grid-cols-2
gap-6
"
>


<div>

<label className="text-sm font-semibold text-gray-700">

Interaction Date

</label>


<input

type="date"

value={today}

readOnly

className="
mt-2
w-full
border
rounded-xl
px-4
py-3
bg-gray-100
text-gray-500
"

 />

</div>




<div>

<label className="text-sm font-semibold text-gray-700">

Follow Up Date

</label>


<input

type="date"

name="follow_up_date"

value={formData.follow_up_date}

onChange={handleChange}

className="
mt-2
w-full
border
rounded-xl
px-4
py-3
focus:ring-2
focus:ring-teal-500
outline-none
"

 />

</div>


</div>







{/* DISCUSSION */}


<div>


<label className="
text-sm
font-semibold
text-gray-700
">

Discussion Notes

</label>


<textarea

name="discussion"

value={formData.discussion}

onChange={handleChange}

rows={5}

placeholder="
Discuss treatment, feedback, samples requested...
"

className="
mt-2
w-full
border
rounded-xl
px-4
py-3
resize-none
outline-none
focus:ring-2
focus:ring-teal-500
"

/>


</div>








{/* AI SUMMARY */}


{
currentInteraction?.doctor_name &&


<div
className="
bg-gradient-to-r
from-blue-50
to-teal-50
border
rounded-2xl
p-5
"
>


<h3
className="
font-bold
text-blue-700
"
>

🤖 AI Generated Summary

</h3>


<p
className="
text-sm
text-gray-700
mt-3
"
>

{
currentInteraction.summary ||
"Summary will appear after AI processing."
}

</p>


</div>

}







{/* ENTITIES */}


{
currentInteraction?.doctor_name &&


<div
className="
border
rounded-2xl
p-5
"
>


<h3
className="
font-bold
text-gray-700
mb-4
"
>

Extracted Entities

</h3>



<div className="grid grid-cols-3 gap-4">


{
[
["Doctor",currentInteraction.entities?.doctor],
["Disease",currentInteraction.entities?.disease],
["Medicine",currentInteraction.entities?.medicine]

].map((item,index)=>(


<div
key={index}
className="
bg-gray-50
rounded-xl
p-4
"
>


<p className="text-xs text-gray-500">

{item[0]}

</p>


<p className="font-semibold mt-1">

{item[1] || "-"}

</p>


</div>


))

}



</div>


</div>

}







<button

type="submit"

disabled={
!formData.doctor_name ||
!formData.discussion
}

className="
w-full
bg-gradient-to-r
from-teal-500
to-blue-600
text-white
font-semibold
py-4
rounded-xl
shadow-md
hover:shadow-lg
hover:scale-[1.01]
transition
disabled:opacity-50
"

>

Save Interaction

</button>



</form>


</div>

);


};


export default InteractionForm;