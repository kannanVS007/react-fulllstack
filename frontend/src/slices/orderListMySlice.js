import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API_URL = 'http://localhost:5000/api/orders';

export const getMyOrders = createAsyncThunk('orders/getMyOrders', async (_, { getState }) => {
    const { auth: { userInfo } } = getState();
    const config = {
        headers: {
            Authorization: `Bearer ${userInfo.accessToken}`,
        },
    };
    const response = await axios.get(`${API_URL}/mine`, config);
    return response.data;
});

const orderListMySlice = createSlice({
    name: 'orderListMy',
    initialState: { orders: [], loading: false, error: null },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(getMyOrders.pending, (state) => {
                state.loading = true;
            })
            .addCase(getMyOrders.fulfilled, (state, action) => {
                state.loading = false;
                state.orders = action.payload;
            })
            .addCase(getMyOrders.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message;
            });
    },
});

export default orderListMySlice.reducer;
