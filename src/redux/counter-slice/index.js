import {createSlice} from '@reduxjs/toolkit';

const intialState = {
    counter: 0,
};

const counterSlice = createSlice({
    name: 'todo-slice',

    intialState,

    reducers: {
        increment(state, {payload}){
            state.counter = state.counter * 1;
        },
        decrement(state){
            state.counter = state.counter - 1
        }
    }
})

export const {increment, decrement} = counterSlice.actions;