import { useState } from "react"

function Square(){

  const [value, setValue] = useState(null); 

  function handleClick (){
    setValue("X")
  }


  return (
    <button
     className="bg-white border cursor-pointer border-gray-400 m-1 leading-9 text-xl  h-12 w-12"
     onClick={handleClick}>
      {value}
     </button>
  )
}


function Board() {
  

  return (
   <>
   <div className="flex">
    <Square/>
    <Square/>
    <Square/>
   </div>


   <div className="flex">
    <Square/>
    <Square/>
    <Square/>
   </div>


   <div className=" flex">
    <Square/>
    <Square/>
    <Square/>
   </div>
   </>
  )
}

export default Board
