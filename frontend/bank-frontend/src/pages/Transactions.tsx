// src/pages/Transactions.tsx
import { useState } from 'react'
import { useGetAccountsQuery, useGetTransactionsQuery } from '../api/api'
import { useAppSelector } from '../hooks'
import {
  Box,
  Typography,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  CircularProgress,
} from '@mui/material'

export default function Transactions() {
  const { data: accounts = [], isLoading: loadingAccounts } = useGetAccountsQuery()
  const [selectedAccount, setSelectedAccount] = useState('')
  const { data: transactions = [], isFetching } = useGetTransactionsQuery(selectedAccount, {
    skip: !selectedAccount,
  })

  return (
    <Box p={4}>
      <Typography variant="h4" gutterBottom>
        Transaction History
      </Typography>

      <FormControl fullWidth sx={{ maxWidth: 400, mb: 4 }}>
        <InputLabel>Select Account</InputLabel>
        <Select
          value={selectedAccount}
          label="Select Account"
          onChange={(e) => setSelectedAccount(e.target.value)}
        >
          {loadingAccounts ? (
            <MenuItem disabled>Loading accounts...</MenuItem>
          ) : (
            accounts.map((acc: any) => (
              <MenuItem key={acc.id} value={acc.accountNumber}>
                {acc.accountNumber} (Balance: ${acc.balance})
              </MenuItem>
            ))
          )}
        </Select>
      </FormControl>

      {isFetching && <CircularProgress />}

      {!selectedAccount && (
        <Typography color="text.secondary">Please select an account to view transactions.</Typography>
      )}

      {selectedAccount && transactions.length === 0 && !isFetching && (
        <Typography>No transactions found.</Typography>
      )}

      {transactions.length > 0 && (
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Date</TableCell>
                <TableCell>Type</TableCell>
                <TableCell>Amount</TableCell>
                <TableCell>Description</TableCell>
                <TableCell>From / To</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {transactions.map((tx: any) => (
                <TableRow key={tx.id}>
                  <TableCell>{new Date(tx.timestamp).toLocaleString()}</TableCell>
                  <TableCell>
                    <Chip
                      label={tx.type.replace('_', ' ')}
                      color={
                        tx.type.includes('DEPOSIT') || tx.type.includes('TRANSFER_IN')
                          ? 'success'
                          : 'warning'
                      }
                      size="small"
                    />
                  </TableCell>
                  <TableCell>${tx.amount.toFixed(2)}</TableCell>
                  <TableCell>{tx.description || '-'}</TableCell>
                  <TableCell>
                    {tx.fromAccount?.accountNumber || '-'} → {tx.toAccount?.accountNumber || '-'}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </Box>
  )
}