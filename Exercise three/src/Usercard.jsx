import React from 'react'

const Usercard = (probs) => {
  return (
    <div>
        {probs.name}
       <div>
         {probs.email}
       </div>
    </div>
  )
}

export default Usercard