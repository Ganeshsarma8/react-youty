import React from 'react'
import { Bookmark } from 'lucide-react'

const Card = (props) => {

  return (   
    <div className='card'>
        <div>
          <div className='top'>
           <img src={props.logo} alt = '' />
           <button>save <Bookmark size={12} /> </button>
          </div>
         <div className='center'>
          <h3>{props.compa} <span>{props.time}</span></h3>
          <h2>{props.post}</h2>
          <div className='tag'>
            <h4>{props.type}</h4>
            <h4>{props.level}</h4>
          </div>
         </div>
    
         <div className='bottom'>
          <div>
              <h3>{props.cost}</h3>
              <p>{props.place}</p>
          </div>
          <button>Apply Now</button>          
         </div>
        </div>
    </div>  
  )
}

export default Card
