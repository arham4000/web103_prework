import { useEffect, useState } from 'react'
import Card from '../components/Card'
import { supabase } from '../client'
import { useNavigate } from 'react-router-dom'

const ShowCreators = () => {
  const [creators, SetCreators] = useState();
  const navigate = useNavigate();

  //Function fetches all creator data from supabase
  const getCreators = async () => {
    const creatorData = await supabase
      .from('creators')
      .select('*')
    SetCreators(creatorData.data)
  }

  //Run getCreators on page load
  useEffect(() => {
    getCreators()
  }, [])




  return (
    <div>
      <h2>All My Favorite Creators</h2>
      <ul>
      {creators && 
        creators.map((creator) => (
          <li key={creator.id}>
            <Card creator={creator}/> 
          </li>
        ))
      }
      </ul>
      
    </div>
  )
}

export default ShowCreators