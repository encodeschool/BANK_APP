// src/pages/Dashboard.tsx
import { useGetAccountsQuery } from '../api/api'
import { DataGrid, type GridColDef } from '@mui/x-data-grid'
import { Box, Typography, Paper } from '@mui/material'

// Define your Account type (must match backend)
interface Account {
  id: number
  accountNumber: string
  balance: number
}

// Properly typed columns
const columns: GridColDef<Account>[] = [
  {
    field: 'accountNumber',
    headerName: 'Account Number',
    width: 220,
    flex: 1,
  },
  {
    field: 'balance',
    headerName: 'Balance',
    type: 'number',
    width: 160,
    flex: 1,
    valueFormatter: (value) => `$${Number(value).toFixed(2)}`,
    headerAlign: 'right',
    align: 'right',
  },
]

export default function Dashboard() {
  const { data: accounts = [], isLoading, error } = useGetAccountsQuery(undefined)

  if (error) {
    return (
      <Box p={4}>
        <Typography color="error">Failed to load accounts.</Typography>
      </Box>
    )
  }

  return (
    <Box p={4}>
      <Typography variant="h4" gutterBottom>
        Your Accounts
      </Typography>

      <Paper elevation={3} sx={{ mt: 3 }}>
        <Box sx={{ width: '100%' }}>
          <DataGrid
            rows={accounts}
            columns={columns}
            loading={isLoading}
            getRowId={(row: Account) => row.id}
            pageSizeOptions={[5, 10, 20]}
            disableRowSelectionOnClick
            sx={{
              '& .MuiDataGrid-cell': {
                fontSize: '1rem',
              },
            }}
          />
        </Box>
      </Paper>
    </Box>
  )
}