import axios from 'axios'
import { GETPOSTS } from './ActionType'

export const getPosts=()=>async(dispatch)=>{
    try {
        const response= await axios.get('http://localhost:5000/post/getposts')
        console.log(response.data)
        dispatch({type:GETPOSTS,payload:response.data.posts})

    } catch (error) {
        console.log(error)
    }
}
