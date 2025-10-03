import { combineReducers } from '@reduxjs/toolkit'
import homeReducer from './reducers/home.reducers'
import authReducer from './reducers/auth.reducer'
import CompareReducer from './reducers/compare.reducer'
import chatReducer from './reducers/chat.reducer'
import listingReducer from './reducers/listing.reducer'
// import activityReducer from './reducers/activity.reducer'
import commentReducer from './reducers/comment.reducer'
import cartReducer from './reducers/cart.reducer'
import orderReducer from './reducers/order.reducer'
import dashboardReducer from './reducers/dashboard.reducer'

const rootReducer = combineReducers({
    auth: authReducer,
    home: homeReducer,
    order: orderReducer,
    dashboard: dashboardReducer,
    compare: CompareReducer,
    cart: cartReducer,
    chat: chatReducer,
    listing: listingReducer,
    // activity: activityReducer,
    comments: commentReducer,
})

export default rootReducer