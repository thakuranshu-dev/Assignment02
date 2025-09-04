import { useState } from 'react'
import {sculptureList} from './data/sculptureData.js'
import './App.css'

/* Assignment
 * Make image clickable to show the description of the image 
 * Post it on github 
 */

function App() {
  const [idx, setIdx] = useState(0)
  const [showDetails, setShowDetails] = useState(false)

  function handleClick(){
    if(idx === sculptureList.length - 1)
      setIdx(0)
    else 
      setIdx(idx + 1)
  } 

  let sculpture = sculptureList[idx];
  
  function handleDetailsClick(){
    setShowDetails(!showDetails)
  }

  return (
    <>
      <button onClick={handleClick}>Next</button>
      <h2>
        <i>{sculpture.name}</i> by {sculpture.artist}
      </h2>
      <h3>
        ({idx + 1} of {sculptureList.length})
      </h3>
      <img className='image' src={sculpture.url} alt={sculpture.alt} onClick={handleDetailsClick}/> 
      <br></br>

      {/* <button onClick={handleDetailsClick}>
        {showDetails ? "Hide" : 'Show'} Details
      </button> */}

      {showDetails && <p className='description'>{sculpture.description}</p>}
        
    </>
  )
}

export default App
