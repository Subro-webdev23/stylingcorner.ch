import { Action, combineReducers, configureStore, ThunkAction } from '@reduxjs/toolkit'
import { persistReducer } from 'redux-persist'

import appointmentReducer from 'slices/appointment'
import authReducer from 'slices/auth'
import bannerReducer from 'slices/banner'
import userReducer from 'slices/user'
import { indexedStorageDB } from 'utils/local-forage'

const rootPersistConfig = {
	key: 'root',
	version: 1,
	storage: indexedStorageDB
}

const rootReducers = combineReducers({
	auth: authReducer,
	user: userReducer,
	appointment: appointmentReducer,
	banner: bannerReducer
})

const persistedReducer = persistReducer(rootPersistConfig, rootReducers)

const store = configureStore({
	reducer: persistedReducer,
	devTools: true,
	middleware: getDefaultMiddleware =>
		getDefaultMiddleware({
			serializableCheck: false
		})
})

export type AppDispatch = typeof store.dispatch
export type RootState = ReturnType<typeof store.getState>
export type AppThunk<ReturnType = void> = ThunkAction<
	ReturnType,
	RootState,
	unknown,
	Action<string>
>

export default store
