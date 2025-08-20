// import React from 'react';
import messiImage from '../assets/messi.jpeg';
import './usercard.css';

function Usercard(props) {
  return (
    <div className='div-container'>
      <h1>{props.name}</h1>
      <img id='user-img' src={props.img} alt='messi'></img>
      <p id='para'>{props.p}</p>
    </div>
  )
}

export default Usercard;
