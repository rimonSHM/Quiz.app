import React, { useState } from 'react'
import './Quiz.css'





const Quiz = () => {


  const checkAns = (e,ans) => {
    if (question.ans===ans) {
      e.target.classList.add("correct");
    }
    else{
      e.target.classList.add("wrong");
    }
  }


    return (
        <div className="container">
           <h1>Quiz App</h1>
           <hr />
           <h2>1. which device is required for the Internet connection</h2>
           <ul>
             <li onClick={(e)=>{checkAns(e,1)}}>Modem</li>
             <li onClick={(e)=>{checkAns(e,2)}}>Router</li>
             <li onClick={(e)=>{checkAns(e,3)}}>LAN Cable</li>
             <li onClick={(e)=>{checkAns(e,4)}}>Pen Drive</li>
           </ul>

           <button>Next</button>
           <div className="index">1 of 5 questions</div>
        </div>
    )
}

export default Quiz


