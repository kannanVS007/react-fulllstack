import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API_URL = 'http://localhost:5000/api/orders';

export const createOrder = createAsyncThunk('orders/createOrder', async (order, { getState }) => {
    const { auth: { userInfo } } = getState();
    const config = {
        headers: {
            Authorization: `Bearer ${userInfo.accessToken}`,
        },
    };
    const response = await axios.post(API_URL, order, config);
    return response.data;
});

const orderSlice = createSlice({
    name: 'orders',
    initialState: { order: null, loading: false, success: false, error: null },
    reducers: {
        resetOrder: (state) => {
            state.success = false;
            state.order = null;
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(createOrder.pending, (state) => {
                state.loading = true;
            })
            .addCase(createOrder.fulfilled, (state, action) => {
                state.loading = false;
                state.success = true;
                state.order = action.payload;
            })
            .addCase(createOrder.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message;
            });
    },
});

export const { resetOrder } = orderSlice.actions;
export default orderSlice.reducer;
