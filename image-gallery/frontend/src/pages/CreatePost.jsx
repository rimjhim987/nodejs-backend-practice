import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const CreatePost = () => {
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()

    const formData = new FormData(e.currentTarget)

    try {
      await axios.post('http://localhost:3000/create-post', formData)
      navigate('/about')
    } catch (error) {
      console.error('Failed to create post:', error)
      alert('Could not create post. Check the backend and try again.')
    }
  }

  return (
    <section className='create-post-section'>
        <h1>Create post</h1>

        <form onSubmit={handleSubmit}>
            <input type='file' name='image' accept='image/*' required />
            <input type='text' name='caption' placeholder='Enter caption' required />
            <button type='submit' >Submit</button>
        </form>
    </section>
  )
}

export default CreatePost