import React,{  useState } from 'react'
import './App.css'

const customDictionary = {

  teh: "the",

  wrok: "work",

  fot: "for",

  exampl: "example"

};



function App() {

  const[inpTxt,setInpTxt]= useState("")
  const[correctT,setCorrectT]= useState("")

  const inpChange=(e)=>{
    const text = e.target.value;
    setInpTxt(text)
    
    const words= text.split(" ")
    
    const correctW= words.map((word)=>{
      const lowerCase=word.toLowerCase()
      return customDictionary[lowerCase]|| word;
    })
    
    const correction=correctW.find(
      (word,index)=> word !==words[index]
    )
    
    setCorrectT(correction|| "")
  }

  return (
    <div>
      <h1>Spell Check and Auto-Correction</h1>
      <textarea
      value={inpTxt}
      onChange={inpChange}
      placeholder='Enter text...'
      rows={5}
      cols={40}/>

      {correctT&&(
        <p>
          Did you mean: <strong>{correctT}</strong>?
        </p>
      )}
      
    </div>
  )
}

export default App
