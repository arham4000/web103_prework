import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router'
import { supabase } from '../client';




const EditCreator = () => {

  const { id } = useParams();
  const [creator, setCreator] = useState();

  //Retrieve creator information from database
  const getCreator = async () => {
    const data = await supabase
      .from('creators')
      .select('*')
      .eq('id', id)
    setCreator(data.data[0])
  }

  //Retrieve creator data on page load
  useEffect(() => {
    getCreator()
  }, [])

  //Submit updated information to database
  const handleSubmit = async (e) => {
    e.preventDefault();
    await supabase
      .from('creators')
      .update(creator)
      .eq('id', creator.id);

    window.location = '/'
  };

  //Track edits to creator via state variable
  const handleChange = (e) => {
    const { name, value } = e.target;
    setCreator({
      ...creator,
      [name]: value
    });
  };

  //Delete creator from database
  const deleteCreator = async (e) => {
    e.preventDefault()
    await supabase
      .from('creators')
      .delete()
      .eq('id', creator.id);

    window.location = '/'
  }




  return (
    <div className="edit-creator-page">
      <h2>Edit Creator</h2>
      {creator &&
        <form>
          <div>
            <label htmlFor='name'>Name: </label>
            <input
              type="text"
              name="name"
              id='name'
              defaultValue={creator.name}
              onChange={handleChange} />
          </div>
          <div>
            <label htmlFor="description">Description: </label>
            <input
              type="text"
              name="description"
              id="description"
              defaultValue={creator.description}
              onChange={handleChange} />
          </div>
          <div>
            <label htmlFor="url">Creator URL: </label>
            <input
              type="text"
              name="url"
              id="url"
              defaultValue={creator.url}
              onChange={handleChange} />
          </div>
          <div>
            <label htmlFor="imageURL">Image Link: </label>
            <input
              type="text"
              name="imageURL"
              id="imageURL"
              defaultValue={creator.imageURL}
              onChange={handleChange} />
          </div>

          <input type="submit" value='Submit' onClick={handleSubmit} />
          <input type='submit' value='Delete Creator' onClick={deleteCreator} />

        </form>
      }

    </div>
  )
}

export default EditCreator