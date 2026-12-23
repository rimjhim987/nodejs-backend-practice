import { useEffect, useState } from 'react'
import axios from 'axios'
 
const Feed = () => {

    const [post, setPost] = useState([])

    useEffect(() => {
        axios.get("http://localhost:3000/posts")
        .then((res)=>{
            setPost(res.data.posts)
        })
    },[])
  return (

   <section className='feed-section'>
    {
        post.length>0?(
            post.map((post)=> (
                <div key={post._id}
                className='post-card'>
                    <img src={post.image} alt={post.caption} />
                    <p>{post.caption}</p>
                </div>
            ))
        ):(
            <h3> No post available</h3>
        )}
   </section>
  )
}

export default Feed