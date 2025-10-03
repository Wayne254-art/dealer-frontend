import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../api/api';

const handleAsyncThunk = async (method, url, payload = null, { rejectWithValue, fulfillWithValue }) => {
    try {
        const { data } = await api[method](url, payload);
        return fulfillWithValue(data);
    } catch (error) {
        return rejectWithValue(error.response?.data || { error: 'Something went wrong' });
    }
}

export const add_to_favorite = createAsyncThunk(
    'favorite/add_to_favorite', (info, thunkAPI) =>
    handleAsyncThunk('post', '/add-to-favorite', info, thunkAPI)
)

export const get_favorite_listing = createAsyncThunk(
    'favorite/get_favorite_listing', (customerId, thunkAPI) =>
    handleAsyncThunk('get', `/get-favorite-listing/${customerId}`, null, thunkAPI)
)

export const get_seller = createAsyncThunk(
    'favorite/get_seller', (sellerId, thunkAPI) =>
    handleAsyncThunk('get', `/home/get-seller/${sellerId}`, null, thunkAPI)
)

export const create_listing_lead = createAsyncThunk(
    'listing/create_listing_lead',
    (info, thunkAPI) =>
        handleAsyncThunk('post', '/create-listing-lead', info, thunkAPI)
)

const initialState = {
    favorite_count: 0,
    favorite: [],
    seller: '',
    errorMessage: '',
    successMessage: ''
}

const listingReducer = createSlice({
    name: 'listing',
    initialState,
    reducers: {
        messageClear: (state) => {
            state.errorMessage = ''
            state.successMessage = ''
        },
        reset_count: (state) => {
            state.favorite_count = 0
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(add_to_favorite.rejected, (state, { payload }) => {
                state.errorMessage = payload?.error || 'an error occured'
            })
            .addCase(add_to_favorite.fulfilled, (state, { payload }) => {
                state.successMessage = payload.messageClear
                state.favorite_count = payload.favorite_count
            })
            .addCase(get_favorite_listing.fulfilled, (state, { payload }) => {
                state.favorite = payload.favorites;
                state.favorite_count = payload.favorite_count;
            })
            .addCase(get_seller.fulfilled, (state, { payload }) => {
                state.seller = payload.seller
            })
            .addCase(create_listing_lead.rejected, (state, { payload }) => {
                state.errorMessage = payload?.error || 'Failed to record lead';
            })
            .addCase(create_listing_lead.fulfilled, (state, { payload }) => {
                state.successMessage = payload.message || 'Lead recorded';
            })
    }
})

export const { messageClear, reset_count } = listingReducer.actions
export default listingReducer.reducer