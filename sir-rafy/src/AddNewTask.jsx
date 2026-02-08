import { useState } from "react";
export const AddNewTask = (props) =>{
    const onAddTask =useRef ('');
    const inAddTask = () => {
        console.log(inputFieldResf.current.value);
        props.setTaskList(inputFieldResf.current.value)
    };
    // const [taskValue , setTaskValue] = useState ('');

    // const onHandleTaskInpute = (event) =>{
    //     setTaskValue(event.target.value);
    // }
    // console.log (taskValue);
    return(
        <div
        style={{
            display: 'flex',
            justifyContent: 'center',
            padding: '10px'
        }}
>
            <input
            type="text"
            style={{
                // fontSize: '30px',
                // witdh: '80%'
            }}
            // onChange={onHandleTaskInpute}
            ref={inputeFieldRef}
            />
            <button
            style={{
                fontSize: '30px',
            }}
            >
                Add
            </button>
         </div>
    );
};