import { createSlice } from '@reduxjs/toolkit';

export const usersData = createSlice({
    name: 'users',
    initialState : [],
    reducers : {
        addUser: (state, action) =>{
            state.push(action.payload)
        }   
        ,
        deleteUser : (state, action) =>
            state.filter((item)=> action.payload.id !== item.id)  
    }
})

export const { addUser, deleteUser } = usersData.actions;

