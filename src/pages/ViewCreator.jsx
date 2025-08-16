import React, { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router'
import { supabase } from '../client';

const ViewCreator = () => {

  const [creator, setCreator] = useState();
  const { id } = useParams();

  //Retrieve creator data from database using id
  const getCreator = async () => {
    const data = await supabase
      .from('creators')
      .select('*')
      .eq('id', id)
    setCreator(data.data[0])
  }

  //Get creator info on page load
  useEffect(() => {
    getCreator()
  }, [])


  return (
    <div>
      {creator &&
        <div>
          <h3>{creator.name}</h3>
          <img
            src={creator.imageURL}
            alt='creator-image'
            className='creator-img'
          />
          <p>{creator.description}</p>
          <p>Find this creator at: {creator.url}</p>
          <Link to={`/edit/${creator.id}`}>Edit Creator</Link>
        </div>
      }
    </div>
  )
}

export default ViewCreator