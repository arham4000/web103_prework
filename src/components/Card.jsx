import React from 'react'
import { Link } from 'react-router'

const Card = ({creator}) => {

  return (
    
    <div className='creator-card'>
      <Link to={`/viewCreator/${creator.id}`}><h3>{creator.name}</h3></Link>
      <img 
        src={creator.imageURL} 
        alt='creator-image'
        className='creator-img'
      />
      <p>{creator.description}</p>
      <p>Find this creator at: {creator.url}</p>
      <Link to={`/edit/${creator.id}`}>Edit Creator</Link>
    </div>
  )
}

export default Card