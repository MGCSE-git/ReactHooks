import { useState } from 'react'

import Picture from './components/Picture'
import Books from './components/Books'

function App() {
  const [picID, setPicID] = useState(1)

  const btnStyle = {
    padding: `1rem 2rem`,
    fontSize: `1.5rem`,
    width: `fit-content`,
    margin: `2rem auto`,
    backgroundColor: `#333`,
    color: `#fff`,
    border: `none`,
    borderRadius: `5px`,
    cursor: `pointer`
  }
  const generatePicID = () => {
    const newID = Math.floor(Math.random() * 826) + 1
    setPicID(newID)
  }
  
  return (
    <div className='w-100 p-5'>
      <h1>Demonstration of useState and useEffect</h1>
      <div style={{ display: `flex`, justifyContent: `center`, gap: `2rem` }}>
        <div>
          <button style={btnStyle} onClick={generatePicID}>
            Generate Random Character
          </button>
          <Picture id={picID} />    
        </div>
        <hr style={{height: `500px`, border: `3px solid #051e98`}} direction="vertical"/>
        <div>
          <Books />
        </div>
      </div>
    </div>
  )
}

export default App
