import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { fetchProducts } from "./productsApi";

// page parametri əlavə edirik
export const getProducts = createAsyncThunk(
    "products/getProducts",
    async (page = 1) => {
        const data = await fetchProducts(page);
        return data;
    }
);

const productsSlice = createSlice({
    name: "products",
    initialState: {
        products: [],
        loading: false,
        error: null,
        page: 1,         // current page
        hasMore: true,  // daha çox məhsul varmı
    },
    reducers: {},

    extraReducers: (builder) => {
        builder
        .addCase(getProducts.pending, (state) => {
            state.loading = true;
        })
        .addCase(getProducts.fulfilled, (state, action) => {
            state.loading = false;
            // mövcud məhsullara əlavə edirik
            state.products = [...state.products, ...action.payload];
            // əgər boş array gəlibsə, daha çox yoxdur
            state.hasMore = action.payload.length > 0;
            state.page += 1;
        })
        .addCase(getProducts.rejected, (state) => {
            state.loading = false;
            state.error = "Failed to fetch products";
        });
    },
});

export default productsSlice.reducer;