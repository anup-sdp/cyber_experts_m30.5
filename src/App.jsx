import { useState } from 'react'
import CyberExperts from './components/CyberExperts'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>      
	  <CyberExperts />
    </>
  )
}

export default App;
