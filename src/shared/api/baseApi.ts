import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

// Define a service using a base URL and expected endpoints
export const baseApi = createApi({
	reducerPath: 'api',
	baseQuery: fetchBaseQuery({ baseUrl: '/fake-api' }),
	tagTypes: ['Task'],
	endpoints: () => ({}),
})

export const { reducer: apiReducer, middleware: apiMiddleware } = baseApi
