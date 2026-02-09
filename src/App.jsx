import React from 'react'
import Counter from './component/Counter'
import NameCard from './component/NameCard'
import UserCard from './component/UserCard'
import Visibility from './component/Visibility'



const App = () => {
  return (
    <div id='app-div'>
     <Counter/>
     <NameCard/>
     <UserCard/>
     <Visibility/>
    </div>
   
  )
}

export default App