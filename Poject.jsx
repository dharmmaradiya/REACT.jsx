import React, { useState } from "react";

export default function Todo() {


  const [text,setText] = useState('');
  const [state,setstate] = useState([]);

  function handlechange(e){
    setText(e.target.value)
  }

  function handlesubmit(e){
    e.preventDefault()
    setstate([...state, text])
    setText('')
  }

  function Delete(id){
    let ans = state.filter((el,i)=>{
      return i != id
    })

    setstate(ans)
  }

  return(
    <div>

    
      <form onSubmit={handlesubmit}>
        <input type="text" placeholder="enter name" value={text} onChange={handlechange} />
        <input type="submit" />
      </form>
      {
        state.map((el,i)=>{
          return <>

              <li key={i}>{el}</li>
              <button onClick={() =>Delete(i)}>Delete</button>
          </>
        })
      } 

    </div>
  );
}