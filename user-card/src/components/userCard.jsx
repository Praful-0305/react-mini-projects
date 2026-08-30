import React from 'react';
import {Bookmark} from 'lucide-react';

const userCard = (props) => {
  return (
   
      <div className="parent">
      <div className="upper">
        <div className="i">
          <img src={props.brandLogo}></img>
        </div>
        <button>Save <Bookmark size="11" /></button>
      </div>

      <div className="centre">
      <h3>{props.companyName}<span>{props.datePosted}</span></h3>
      <h3>{props.post}r</h3>
      <div className="sub">
        <p>{props.tag1}</p>
        <p>{props.tag2}</p>
      </div>
      </div>

      <div className="lower">
        <div className="p1">
          <h4>{props.pay}</h4>
          <span>{props.location}</span>
        </div>
        <button>Apply Now</button>
      
       
      </div>

    </div>
    
  )
}

export default userCard
