import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import type { RootState } from '../store/store'

const baseQuery = fetchBaseQuery({
  baseUrl: 'http://localhost:8080',
  prepareHeaders: (headers, { getState }) => {
    const token = (getState() as RootState).auth.token
    if (token) {
      headers.set('Authorization', `Bearer ${token}`)
    }
    return headers
  },
})

export const api = createApi({
  baseQuery,
  endpoints: (builder) => ({
    login: builder.mutation<{ token: string }, { username: string; password: string }>({
      query: (credentials) => ({
        url: '/auth/login',
        method: 'POST',
        body: credentials,
      }),
    }),
    register: builder.mutation<void, { username: string; password: string; email: string }>({
      query: (data) => ({
        url: '/auth/register',
        method: 'POST',
        body: data,
      }),
    }),
    getAccounts: builder.query<any[], void>({
      query: () => '/accounts',
    }),
    getTransactions: builder.query<any[], string>({
      query: (accountNumber) => `/transactions/${accountNumber}`,
    }),
    deposit: builder.mutation<void, { accountNumber: string; amount: number }>({
      query: ({ accountNumber, amount }) => ({
        url: `/transactions/deposit/${accountNumber}`,
        method: 'POST',
        body: { amount },
      }),
    }),
    // Add these to your api endpoints
    withdraw: builder.mutation<void, { accountNumber: string; amount: number }>({
      query: ({ accountNumber, amount }) => ({
        url: `/transactions/withdraw/${accountNumber}`,
        method: 'POST',
        body: { amount },
      }),
    }),
    transfer: builder.mutation<void, { fromAccountNumber: string; toAccountNumber: string; amount: number }>({
      query: ({ fromAccountNumber, toAccountNumber, amount }) => ({
        url: `/transactions/transfer/${fromAccountNumber}`,
        method: 'POST',
        body: { toAccountNumber, amount },
      }),
    }),
  }),
})

export const {
  useLoginMutation,
  useRegisterMutation,
  useGetAccountsQuery,
  useGetTransactionsQuery,
  useDepositMutation,
  useWithdrawMutation,
  useTransferMutation,   // ← ADD THIS
} = api