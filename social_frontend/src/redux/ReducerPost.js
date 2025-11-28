import { GETPOSTS } from "./ActionType"

const initialState = {
    posts:[],
    user:null,
    conversations:[],
    invitations:[]
}

export const reducer=(state = initialState, { type, payload }) => {
  switch (type) {

  case GETPOSTS:
    return { ...state, posts:payload }

  default:
    return state
  }
}
