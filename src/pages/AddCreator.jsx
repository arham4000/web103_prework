import React, { useState } from 'react'
import { supabase } from '../client'

const AddCreator = () => {

  const [creator, setCreator] = useState(
    { 
      name: '',
      url: '',
      description: '',
      imageURL: ''
    }
  );

  const handleSubmit = async (e) => {
    e.preventDefault();
    await supabase
      .from('creators')
      .insert(creator);

    window.location = '/'
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCreator({
      ...creator,
      [name]: value
    });

  };

  return (
    <div className="add-creator-page">
      <h2>Add A New Creator</h2>
      <form>
        <div>
          <label htmlFor='name'>Name: </label>
          <input type="text" name="name" id='name' onChange={handleChange} />
        </div>
        <div>
          <label htmlFor="description">Description: </label>
          <input type="text" name="description" id="description" onChange={handleChange} />
        </div>
        <div>
          <label htmlFor="url">Creator URL: </label>
          <input type="text" name="url" id="url" onChange={handleChange} />
        </div>
        <div>
          <label htmlFor="imageURL">Image Link: </label>
          <input type="text" name="imageURL" id="imageURL" onChange={handleChange} />
        </div>

        <input type="submit" value='Submit' onClick={handleSubmit} />
      </form>
    </div>
  )
}

export default AddCreator