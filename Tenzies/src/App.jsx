
import Die from "./Die"
import {useRef, useState,useEffect} from "react"
import { nanoid } from 'nanoid'
import Confetti from "react-confetti"
import { useWindowSize } from 'react-use'

export default function App(){

  function generateAllNewDice(){
    return new Array(10)
                .fill(0)
                .map(()=>(
                  {value:Math.ceil(Math.random()*6),
                    isHeld:false,
                    id:nanoid()
                  }
                ))
  }
  const [diceArray,setdiceArray]=useState(()=>generateAllNewDice())
  const rollButtonRef=useRef(null)

  const gameWon=diceArray.every(obj=>obj.isHeld) &&
    diceArray.every(obj=>obj.value===diceArray[0].value)

  useEffect(()=>{
    rollButtonRef.current.focus()
  },[gameWon])
  
  function handleRoll(){
    if(!gameWon){
      setdiceArray(prev=>(
      prev.map(obj=>(
        obj.isHeld ? obj:{...obj,value:Math.ceil(Math.random()*6)}
      ))
    ))
    }else{
      setdiceArray(generateAllNewDice())
    }
  }

  function hold(id){
    setdiceArray(prev=>(
      prev.map(obj=>(
        obj.id===id ? {...obj,isHeld:!obj.isHeld}:obj 
      ))
    ))
  }

  const diceComponents=diceArray.map(obj=>(
  <Die 
    key={obj.id} 
    id={obj.id}
    num={obj.value} 
    isHeld={obj.isHeld}
    hold={hold}
  />
  ))
  return (
      <div className="box">
        <h1 className="title">Tenzies</h1>
        <p className="instructions">Roll until all dice are the same. Click each die to freeze it at its current value between rolls.</p>
        <div className="dice-grid">
          {diceComponents}
        </div>
        <button id="Roll" onClick={handleRoll} ref={rollButtonRef}>
          {gameWon?"New Game":"Roll"}
        </button>
        {gameWon && <Confetti />}
      </div>
  )
}