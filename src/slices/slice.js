import {createSlice} from '@reduxjs/toolkit'

const initialState = {
    users:[]
}

export const userslice = createSlice({
    name: 'users',
    initialState,
    reducers:{
        setUsers:(state, action)=>{
            state.users = [...state.users, action.payload]
        }
    }
})

export const {setUsers} = userslice.actions;

export default userslice.reducer;