import { useState } from 'react'
import axios from 'axios'

function Create() {
  const [task,setTask] = useState("");
  const handleAdd = () => {
      console.log("BUTTON CLICKED");
      axios.post('http://localhost:3000/add', {task:task})
      .then((results) => {
        location.reload()
      })
      .catch((err) => console.log(err))
  }
  return (
    <>
      <div className="create_form">
        <input type = "text" name="" id="" 
        placeholder='Enter Task' 
        onChange={(e) => setTask(e.target.value)}/>
        <button onClick={handleAdd}> Add </button>
      </div>
    </>
  )
}

export default Create
