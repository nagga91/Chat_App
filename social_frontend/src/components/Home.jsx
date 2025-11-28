import React from 'react'
import { useSelector } from 'react-redux'

const Home = () => {
    const posts=useSelector(state=>state.posts)
    console.log(posts)
  return (
    <div>
        {
            posts.map(post=>
                <div>
                    {post.title}
                    <img style={{width:"200px"}} src={post.picture} alt="" />
                </div>
            )
        }
    </div>
  )
}

export default Home