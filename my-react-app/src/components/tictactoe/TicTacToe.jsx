import React from 'react'
import './TicTacToe.css'
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Circle from '../../assets/circle.jpeg'
import Cross from '../../assets/cross.png'
import { useState } from 'react'
function TicTacToe() {
    let [flag,setFlag]=useState(true)
    let [board,setBoard]=useState(Array(9).fill(""))

    function checkWinner(){
      
      let combo=[
        [0,1,2],
        [0,3,6],
        [3,4,5],
        [6,7,8],
        [0,4,,8],
        [2,4,6],
        [1,4,7],
        [2,5,8]
      ]  

      for (let i of combo){
        
        let [a,b,c]=i
        if (board[a] && board[a]===board[b] && board[b]===board[c]){
          return board[a]
        }
      } 
      
      return ;

    }
    
    const action=(i)=>{
     
      if(board[i]===""){
      const newboard=[...board]
       newboard[i]= flag ? "circle" : "cross"
        setFlag(!flag)
        setBoard(newboard)
      
    }
    else{
    toast.error("You can not write here");
  }
  let winner=checkWinner()
    if(winner!==undefined){
      toast.success(`Player ${winner} won`)
      setBoard(Array(9).fill(""))
    }
    
  }
  
  
    
  return (
    <div className='container flex flex-col justify-center items-center h-screen text-white bg-slate-900'>
  <h1 className='font-extrabold text-5xl'>
    Tic Tac Toe Game With <span className='text-red-500'>React</span>
  </h1>

  <div className="bg-white rounded-xl shadow-lg w-120 flex flex-wrap gap-2 justify-center items-center mt-10 py-4 px-4" id="board">
    {board.map((e,index)=>(
      <div 
        key={index}
        className="h-32 w-32 bg-slate-200 hover:bg-blue-200 transition duration-300 flex justify-center items-center rounded-lg cursor-pointer"
        onClick={()=>action(index)}>
        {e==="circle" && <img src={Circle} alt="Circle" className="h-20 w-20" />}
        {e==="cross" && <img src={Cross} alt="Cross" className="h-20 w-20" />}
      </div>
    ))}
  </div>

  <button 
    className="mt-6 bg-gradient-to-r from-red-500 to-blue-600 text-white font-semibold rounded-xl p-3 px-6 shadow-lg hover:opacity-90 transition"
    onClick={()=>{
      setBoard(Array(9).fill(""))
    }}
  >
    Reset
  </button>
  
  <ToastContainer autoClose={1000}/>
</div>

    
  )
}

export default TicTacToe