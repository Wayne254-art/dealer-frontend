import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import api from '../../api/api'

export const get_listings = createAsyncThunk(
    'listing/get_listings',
    async (_, { fulfillWithValue, rejectWithValue }) => {
        try {
            const { data } = await api.get('/home/get-listings')
            return fulfillWithValue(data)
        } catch (error) {
            return rejectWithValue(error.response?.data || 'Something went wrong')
        }
    }
)

export const get_listing_details = createAsyncThunk(
    'listing/get_listing_details',
    async (slug, { fulfillWithValue, rejectWithValue }) => {
        try {
            const { data } = await api.get(`/home/get-listing-details/${slug}`)
            return fulfillWithValue(data)
        } catch (error) {
            return rejectWithValue(error.response?.data || 'Something went wrong')
        }
    }
)

export const get_all_listing_by_seller = createAsyncThunk(
    'listing/get_all_listing_by_seller',
    async (slug, { fulfillWithValue, rejectWithValue }) => {
        try {
            const { data } = await api.get(`/home/get-all-listing-by-seller/${slug}`)
            return fulfillWithValue(data)
        } catch (error) {
            return rejectWithValue(error.response?.data || 'Something went wrong')
        }
    }
)

export const query_listings = createAsyncThunk(
    'listing/query_listings',
    async (query, { fulfillWithValue, rejectWithValue }) => {
        try {
            const params = new URLSearchParams();

            // Price range
            if (query.priceRange) {
                const [low, high] = query.priceRange.split('-').map(v => v.replace(/[^0-9]/g, ''));
                params.append("lowPrice", low);
                params.append("highPrice", high);
            }

            // Mileage range
            if (query.mileageRange) {
                const [low, high] = query.mileageRange.split('-').map(v => v.replace(/[^0-9]/g, ''));
                params.append("lowMileage", low);
                params.append("highMileage", high);
            }

            // Other filters
            if (query.sortPrice) params.append("sortPrice", query.sortPrice);
            if (query.page) params.append("pageNumber", query.page);
            if (query.searchValue) params.append("searchValue", query.searchValue);

            if (query.condition) params.append("condition", query.condition);
            if (query.make) params.append("make", query.make);
            if (query.model) params.append("model", query.model);
            if (query.type) params.append("type", query.type);
            if (query.year) params.append("year", query.year);
            if (query.transmission) params.append("transmission", query.transmission);
            if (query.fuelType) params.append("fuelType", query.fuelType);
            if (query.engineSize) params.append("engineSize", query.engineSize);
            if (query.cylinders) params.append("cylinders", query.cylinders);

            const { data } = await api.get(`/home/query-listings?${params.toString()}`);

            return fulfillWithValue(data);
        } catch (error) {
            return rejectWithValue(error.response?.data || 'Something went wrong');
        }
    }
)

export const price_range_listing = createAsyncThunk(
    'listing/price_range_listing',
    async (_, { fulfillWithValue, rejectWithValue }) => {
        try {
            const { data } = await api.get('/home/price-range-latest-listing')
            return fulfillWithValue(data)
        } catch (error) {
            return rejectWithValue(error.response?.data || 'Something went wrong')
        }
    }
)

export const filter_listings = createAsyncThunk(
    "listings/filter_listings",
    async (filters, { fulfillWithValue, rejectWithValue }) => {
        try {
            const { data } = await api.get(`/filter-listings`, { params: filters });
            return fulfillWithValue(data)
        } catch (error) {
            return rejectWithValue(error.response?.data || "Something went wrong");
        }
    }
)

export const hero_listing_images = createAsyncThunk(
    'listings/hero_listing_images',
    async (_, { rejectWithValue }) => {
        try {
            const { data } = await api.get('/home/hero-listing-images')
            return data.hero_images
        } catch (error) {
            return rejectWithValue(error.response?.data || "Something went wrong");
        }
    }
)

export const hero_listing_filter = createAsyncThunk(
    'listings/hero_listing_filter',
    async (type, { rejectWithValue }) => {
        try {
            const { data } = await api.get(`/listing?type=${type}`)
            return data
        } catch (error) {
            return rejectWithValue(error.response?.data || "Something went wrong");
        }
    }
)

export const get_all_blogs = createAsyncThunk(
    'blogs/get_all_blogs',
    async (_, { rejectWithValue }) => {
        try {
            const { data } = await api.get('/get-all-blogs');
            return data;
        } catch (err) {
            return rejectWithValue(err.response?.data?.message || "Failed to fetch blogs");
        }
    }
)

export const get_blog_details = createAsyncThunk(
    'blog/get_blog_details',
    async (slug, { fulfillWithValue, rejectWithValue }) => {
        try {
            const { data } = await api.get(`/home/get-blog-details/${slug}`)
            return fulfillWithValue(data)
        } catch (error) {
            return rejectWithValue(error.response?.data || 'Something went wrong')
        }
    }
)

export const get_all_faq = createAsyncThunk(
    'faq/get_all_faq',
    async (slug, { fulfillWithValue, rejectWithValue }) => {
        try {
            const { data } = await api.get(`/home/get-all-faqs`)
            return fulfillWithValue(data)
        } catch (error) {
            return rejectWithValue(error.response?.data || 'Something went wrong')
        }
    }
)

export const get_all_categorys = createAsyncThunk(
    'product/get_category',
    async (_, thunkAPI) => {
        try {
            const response = await api.get('/home/get-all-categorys')
            return thunkAPI.fulfillWithValue(response.data)
        } catch (error) {
            console.log(error.response)
        }
    }
)

export const price_range_product = createAsyncThunk(
    'product/price_range_product',
    async (_, thunkAPI) => {
        try {
            const response = await api.get('/home/price-range-latest-products')
            return thunkAPI.fulfillWithValue(response.data)
        } catch (error) {
            console.log(error.response)
        }
    }
)

export const query_products = createAsyncThunk(
    'product/query_products',
    async (query, thunkAPI) => {
        try {
            const response = await api.get(`/home/query-products?category=${query.category}&&rating=${query.rating}&&lowPrice=${query.low}&&highPrice=${query.high}&&sortPrice=${query.sortPrice}&&pageNumber=${query.pageNumber}&&searchValue=${query.searchValue ? query.searchValue : ''}`)
            return thunkAPI.fulfillWithValue(response.data)
        } catch (error) {
            console.log(error.response)
        }
    }
)

export const get_product = createAsyncThunk(
    'product/get_product',
    async (slug, thunkAPI) => {
        try {
            const response = await api.get(`/home/get-product/${slug}`)
            console.log(response.data)
            return thunkAPI.fulfillWithValue(response.data)
        } catch (error) {
            console.log(error.response)
        }
    }
)

export const get_seller_product_ads = createAsyncThunk(
    'seller/get_seller_product_ads',
    async (slug, { rejectWithValue }) => {
        try {
            const { data } = await api.get(`/home/${slug}/products`);
            return data;
        } catch (err) {
            return rejectWithValue(err.response?.data?.message || 'Failed to fetch seller products');
        }
    }
)

// Async thunk for subscribing to the newsletter
export const subscribe_newsletter = createAsyncThunk(
    'newsletter/subscribe',
    async ({ email }, { rejectWithValue }) => {
        try {
            const { data } = await api.post('/newsletter/subscribe', { email });
            return data;
        } catch (err) {
            return rejectWithValue(err.response?.data?.message || 'Subscription failed');
        }
    }
)

export const customer_review = createAsyncThunk(
    'review/customer_review',
    async (info, thunkAPI) => {
        try {
            const response = await api.post('/home/customer/submit-review', info)
            return thunkAPI.fulfillWithValue(response.data)
        } catch (error) {
        }
    }
)

export const get_reviews = createAsyncThunk(
    'review/get_reviews',
    async (params, thunkAPI) => {
        try {
            const response = await api.get(`/home/customer/get-reviews/${params.productId}?pageNo=${params.pageNumber}`)
            return thunkAPI.fulfillWithValue(response.data)
        } catch (error) {
        }
    }
)

// Async thunk to send contact form
export const send_contact = createAsyncThunk(
    "contact/send_contact",
    async (formData, { rejectWithValue }) => {
        try {
            const response = await api.post("/home/customer/contact", formData);
            return response.data;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.error || "Failed to send contact form"
            );
        }
    }
)

// Async thunk to fetch all dealers
export const all_dealers = createAsyncThunk(
    "dealers/all_dealers",
    async (_, { rejectWithValue }) => {
        try {
            const { data } = await api.get("/home/all-dealers");
            return data;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.error || "Failed to fetch sellers"
            );
        }
    }
);

export const get_filters = createAsyncThunk(
    'home/get_filters',
    async (_, { fulfillWithValue, rejectWithValue }) => {
        try {
            const { data } = await api.get("/home/get-filters");
            return fulfillWithValue(data);
        } catch (error) {
            return rejectWithValue(error.response?.data || 'Failed to fetch filters');
        }
    }
);


export const homeReducer = createSlice({
    name: 'home',
    initialState: {
        listings: [],
        products: [],
        latest_products: [],
        categorys: [],
        heroListings: [],
        totalListings: 0,
        totalProducts: 0,
        totalFilteredListings: 0,
        totalNewListings: 0,
        totalForeignUsedListings: 0,
        totalLocalUsedListings: 0,
        perPage: 4,
        compareList: [],
        latest_listing: [],
        topRated_listing: [],
        recommended_listings: [],
        popular_listings: [],
        featured_listings: [],
        sponsered_listings: [],
        priceRange: { low: 0, high: 100 },
        listing: {},
        blog: {},
        product: {},
        selectedFilters: {},
        filters: {
            conditions: [],
            makes: [],
            models: [],
            types: [],
            years: [],
            transmissions: [],
            fuels: [],
            mileages: [],
            engines: [],
            cylinders: []
        },
        relatedListings: [],
        moreListings: [],
        relatedProducts: [],
        seller: null,
        totalReview: 0,
        rating_review: [],
        hero_images: [],
        reviews: [],
        dealers: [],
        banners: [],
        blogs: [],
        faqs: [],
        loading: false,
        successMessage: '',
        errorMessage: '',
    },
    reducers: {
        messageClear: (state, _) => {
            state.successMessage = ''
            state.errorMessage = ''
        },
        setSelectedFilters: (state, action) => {
            state.selectedFilters = { ...state.selectedFilters, ...action.payload };
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(get_listings.fulfilled, (state, { payload }) => {
                state.listings = payload.listings
                state.latest_listing = payload.latest_listing
                state.topRated_listing = payload.topRated_listing
                state.discount_listing = payload.discount_listing
                state.recommended_listings = payload.recommended_listings
                state.featured_listings = payload.featured_listings
                state.popular_listings = payload.popular_listings
                state.sponsered_listings = payload.sponsered_listings
            })

            .addCase(get_listing_details.fulfilled, (state, { payload }) => {
                state.listing = payload.listing
                state.relatedListings = payload.relatedListings
                state.moreListings = payload.moreListings
            })

            .addCase(get_blog_details.fulfilled, (state, { payload }) => {
                state.blog = payload.blog
            })

            .addCase(get_all_listing_by_seller.fulfilled, (state, { payload }) => {
                state.seller = payload.seller;
                state.listings = payload.listings
            })

            .addCase(query_listings.fulfilled, (state, { payload }) => {
                state.listings = payload.listings
                state.totalListings = payload.totalListings
                state.perPage = payload.perPage
            })

            .addCase(price_range_listing.fulfilled, (state, { payload }) => {
                state.latest_listing = payload.latest_listing
                state.priceRange = payload.priceRange
            })

            .addCase(filter_listings.fulfilled, (state, { payload }) => {
                state.listings = payload.listings
                state.totalFilteredListings = payload.totalFilteredListings
                state.totalNewListings = payload.totalNewListings
                state.totalForeignUsedListings = payload.totalForeignUsedListings
                state.totalLocalUsedListings = payload.totalLocalUsedListings
            })

            .addCase(hero_listing_images.fulfilled, (state, { payload }) => {
                state.hero_images = payload
            })

            .addCase(get_filters.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(get_filters.fulfilled, (state, { payload }) => {
                state.loading = false;
                state.filters = payload;
            })
            .addCase(get_filters.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

            .addCase(hero_listing_filter.fulfilled, (state, { payload }) => {
                // console.log("Filtered Listings Payload:", payload);
                state.heroListings = Array.isArray(payload.listings) ? payload.listings : [];
            })

            .addCase(get_all_blogs.fulfilled, (state, { payload }) => {
                state.blogs = payload;
            })

            .addCase(get_all_faq.fulfilled, (state, { payload }) => {
                state.faqs = payload;
            })

            .addCase(get_all_categorys.fulfilled, (state, action) => {
                state.categorys = action.payload.categorys
            })

            .addCase(price_range_product.fulfilled, (state, action) => {
                state.latest_products = action.payload.latest_products
                state.priceRange = action.payload.priceRange
            })
            .addCase(query_products.fulfilled, (state, action) => {
                state.products = action.payload.products
                state.totalProducts = action.payload.totalProducts
                state.perPage = action.payload.perPage
            })
            .addCase(get_product.fulfilled, (state, action) => {
                state.product = action.payload.product
                state.relatedProducts = action.payload.relatedProducts
            })
            .addCase(get_seller_product_ads.fulfilled, (state, action) => {
                state.seller = action.payload.seller;
                state.products = action.payload.products;
            })
            .addCase(subscribe_newsletter.pending, (state) => {
                state.loading = true;
            })
            .addCase(subscribe_newsletter.fulfilled, (state, { payload }) => {
                state.loading = false;
                state.successMessage = payload.message;
            })
            .addCase(subscribe_newsletter.rejected, (state, { payload }) => {
                state.loading = false;
                state.errorMessage = payload;
            })
            .addCase(customer_review.fulfilled, (state, action) => {
                state.successMessage = action.payload.message
            })
            .addCase(get_reviews.fulfilled, (state, action) => {
                state.reviews = action.payload.reviews
                state.totalReview = action.payload.totalReview
                state.rating_review = action.payload.rating_review
            })
            .addCase(send_contact.pending, (state) => {
                state.loading = true;
                state.successMessage = '';
                state.errorMessage = '';
            })
            .addCase(send_contact.fulfilled, (state, { payload }) => {
                state.loading = false;
                state.successMessage = payload.message || "Message sent successfully";
            })
            .addCase(send_contact.rejected, (state, { payload }) => {
                state.loading = false;
                state.errorMessage = payload || "Failed to send contact form";
            })
            .addCase(all_dealers.pending, (state) => {
                state.loading = true;
                state.errorMessage = null;
            })
            .addCase(all_dealers.fulfilled, (state, action) => {
                state.loading = false;
                state.dealers = action.payload;
            })
            .addCase(all_dealers.rejected, (state, action) => {
                state.loading = false;
                state.errorMessage = action.payload;
            });
    }
})

export const { messageClear, setSelectedFilters } = homeReducer.actions
export default homeReducer.reducer