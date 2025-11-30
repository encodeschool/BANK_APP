// src/pages/Account.tsx
import { useState } from 'react'
import {
  Box,
  Typography,
  Paper,
  Tabs,
  Tab,
  TextField,
  Button,
  Alert,
  CircularProgress,
  Card,
  CardContent,
} from '@mui/material'
import {
  useGetAccountsQuery,
  useDepositMutation,
  useWithdrawMutation,
  useTransferMutation,
} from '../api/api'

interface TabPanelProps {
  children?: React.ReactNode
  index: number
  value: number
}

function TabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props
  return (
    <div role="tabpanel" hidden={value !== index} {...other}>
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  )
}

export default function Account() {
  const { data: accounts = [], isLoading } = useGetAccountsQuery()
  const [tab, setTab] = useState(0)
  const [selectedAccount, setSelectedAccount] = useState('')

  // Form states
  const [depositAmount, setDepositAmount] = useState('')
  const [withdrawAmount, setWithdrawAmount] = useState('')
  const [transferTo, setTransferTo] = useState('')
  const [transferAmount, setTransferAmount] = useState('')

  // RTK Query mutations
  const [deposit, { isLoading: depositing, isSuccess: depositSuccess, error: depositError }] =
    useDepositMutation()
  const [withdraw, { isLoading: withdrawing, isSuccess: withdrawSuccess, error: withdrawError }] =
    useWithdrawMutation()
  const [transfer, { isLoading: transferring, isSuccess: transferSuccess, error: transferError }] =
    useTransferMutation()

  const handleDeposit = async () => {
    if (!selectedAccount || !depositAmount) return
    await deposit({ accountNumber: selectedAccount, amount: Number(depositAmount) })
    setDepositAmount('')
  }

  const handleWithdraw = async () => {
    if (!selectedAccount || !withdrawAmount) return
    await withdraw({ accountNumber: selectedAccount, amount: Number(withdrawAmount) })
    setWithdrawAmount('')
  }

  const handleTransfer = async () => {
    if (!selectedAccount || !transferTo || !transferAmount) return
    await transfer({
      fromAccountNumber: selectedAccount,
      toAccountNumber: transferTo,
      amount: Number(transferAmount),
    })
    setTransferTo('')
    setTransferAmount('')
  }

  if (isLoading) return <CircularProgress />

  const currentBalance = accounts.find((a: any) => a.accountNumber === selectedAccount)?.balance || 0

  return (
    <Box p={4}>
      <Typography variant="h4" gutterBottom>
        Account Operations
      </Typography>

      {/* Account Selector */}
      <Paper sx={{ p: 3, mb: 4 }}>
        <Typography variant="h6" gutterBottom>
          Select Account
        </Typography>
        <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
          {accounts.map((acc: any) => (
            <Card
              key={acc.id}
              variant={selectedAccount === acc.accountNumber ? 'outlined' : 'elevation'}
              elevation={selectedAccount === acc.accountNumber ? 8 : 1}
              sx={{
                cursor: 'pointer',
                borderColor: selectedAccount === acc.accountNumber ? 'primary.main' : undefined,
                borderWidth: selectedAccount === acc.accountNumber ? 3 : 1,
              }}
              onClick={() => setSelectedAccount(acc.accountNumber)}
            >
              <CardContent>
                <Typography variant="body2" color="text.secondary">
                  {acc.accountNumber}
                </Typography>
                <Typography variant="h6" fontWeight="bold">
                  ${acc.balance.toFixed(2)}
                </Typography>
              </CardContent>
            </Card>
          ))}
        </Box>
      </Paper>

      {!selectedAccount && (
        <Alert severity="info">Please select an account to perform operations.</Alert>
      )}

      {selectedAccount && (
        <>
          <Paper sx={{ mb: 4 }}>
            <Typography variant="h5" p={3} bgcolor="primary.main" color="white">
              Current Balance: ${currentBalance.toFixed(2)}
            </Typography>
          </Paper>

          <Paper>
            <Tabs value={tab} onChange={(_, v) => setTab(v)} centered>
              <Tab label="Deposit" />
              <Tab label="Withdraw" />
              <Tab label="Transfer" />
            </Tabs>

            <TabPanel value={tab} index={0}>
              <Box maxWidth={400}>
                <TextField
                  fullWidth
                  label="Amount to Deposit"
                  type="number"
                  value={depositAmount}
                  onChange={(e) => setDepositAmount(e.target.value)}
                  sx={{ mb: 2 }}
                />
                <Button
                  variant="contained"
                  size="large"
                  onClick={handleDeposit}
                  disabled={depositing || !depositAmount}
                >
                  {depositing ? <CircularProgress size={24} /> : 'Deposit'}
                </Button>
                {depositSuccess && <Alert severity="success" sx={{ mt: 2 }}>Deposit successful!</Alert>}
                {depositError && <Alert severity="error" sx={{ mt: 2 }}>Deposit failed!</Alert>}
              </Box>
            </TabPanel>

            <TabPanel value={tab} index={1}>
              <Box maxWidth={400}>
                <TextField
                  fullWidth
                  label="Amount to Withdraw"
                  type="number"
                  value={withdrawAmount}
                  onChange={(e) => setWithdrawAmount(e.target.value)}
                  sx={{ mb: 2 }}
                />
                <Button
                  variant="contained"
                  color="warning"
                  size="large"
                  onClick={handleWithdraw}
                  disabled={withdrawing || !withdrawAmount || Number(withdrawAmount) > currentBalance}
                >
                  {withdrawing ? <CircularProgress size={24} /> : 'Withdraw'}
                </Button>
                {withdrawSuccess && <Alert severity="success" sx={{ mt: 2 }}>Withdrawal successful!</Alert>}
                {withdrawError && <Alert severity="error" sx={{ mt: 2 }}>Insufficient funds or error!</Alert>}
              </Box>
            </TabPanel>

            <TabPanel value={tab} index={2}>
              <Box maxWidth={500}>
                <TextField
                  fullWidth
                  label="Recipient Account Number"
                  value={transferTo}
                  onChange={(e) => setTransferTo(e.target.value)}
                  sx={{ mb: 2 }}
                />
                <TextField
                  fullWidth
                  label="Amount to Transfer"
                  type="number"
                  value={transferAmount}
                  onChange={(e) => setTransferAmount(e.target.value)}
                  sx={{ mb: 2 }}
                />
                <Button
                  variant="contained"
                  color="secondary"
                  size="large"
                  onClick={handleTransfer}
                  disabled={transferring || !transferTo || !transferAmount}
                >
                  {transferring ? <CircularProgress size={24} /> : 'Transfer'}
                </Button>
                {transferSuccess && <Alert severity="success" sx={{ mt: 2 }}>Transfer successful!</Alert>}
                {transferError && <Alert severity="error" sx={{ mt: 2 }}>Transfer failed!</Alert>}
              </Box>
            </TabPanel>
          </Paper>
        </>
      )}
    </Box>
  )
}