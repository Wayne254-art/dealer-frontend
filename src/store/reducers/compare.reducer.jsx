import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../api/api";

// Async thunk to fetch listings details from backend
export const fetchCompareListings = createAsyncThunk(
  "compare/fetchCompareListings",
  async (listingIds, { fulfillWithValue, rejectWithValue }) => {
    try {
      const { data } = await api.post("/home/compare", { listingIds });
      return fulfillWithValue(data);
    } catch (error) {
      return rejectWithValue(error.response?.data || "Failed to fetch listings");
    }
  }
);

const compareSlice = createSlice({
  name: "compare",
  initialState: {
    selectedListings: [], // Store selected listing IDs
    selectedListingsImages: [], // Store first image of selected listings
    comparedListings: [], // Store fetched listing details
    loading: false,
    error: null,
  },
  reducers: {
    toggleCompare: (state, action) => {
      const { listingId, images } = action.payload;
      const index = state.selectedListings.indexOf(listingId);

      if (index === -1) {
        // Add to compare (only if less than 3 listings are selected)
        if (state.selectedListings.length < 3) {
          state.selectedListings.push(listingId);
          state.selectedListingsImages.push(images[0]); // Store only the first image
        }
      } else {
        // Remove from compare
        state.selectedListings.splice(index, 1);
        state.selectedListingsImages.splice(index, 1);
      }
    },
    clearCompare: (state) => {
      state.selectedListings = [];
      state.selectedListingsImages = [];
      state.comparedListings = [];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCompareListings.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCompareListings.fulfilled, (state, action) => {
        state.loading = false;
        state.comparedListings = action.payload.listings;
      })
      .addCase(fetchCompareListings.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { toggleCompare, clearCompare } = compareSlice.actions;
export default compareSlice.reducer;
