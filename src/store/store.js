import {configureStore} from '@reduxjs/toolkit'
import { userslice } from '../slices/slice';

const store = configureStore({
     reducer:{
        userInfo: userslice.reducer,
     }
});

export default store;