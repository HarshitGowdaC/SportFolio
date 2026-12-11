import { useContext } from 'react'
import { Alert, Button, CircularProgress, Container, Stack, Typography } from '@mui/material'
import { Link, Navigate, Route, Routes } from 'react-router-dom'
import { logOut } from './api.js'
import { AuthContext } from './auth-context.js'
import AuthProvider from './AuthProvider.jsx'
import { FinishSignup, SignInPage } from './AccountPages.jsx'
import AdminPage from './AdminPage.jsx'
import AthletePage from './AthletePage.jsx'
import { configured } from './firebase.js'
import { ActionStatus } from './FormState.jsx'
import { readableError, useAction } from './hooks.js'
import RequestsPage from './RequestsPage.jsx'
import { ScoutSearch, ShortlistPage } from './ScoutPages.jsx'

function Dashboard({ account }) {
  if (account.role === 'athlete') return <>
    <Stack direction="row">
      <Button component={Link} to="/firebase">Profile</Button>
      <Button component={Link} to="/firebase/requests">Requests</Button>
    </Stack>
    <Routes>
      <Route index element={<AthletePage />} />
      <Route path="requests" element={<RequestsPage />} />
      <Route path="*" element={<Navigate to="/firebase" replace />} />
    </Routes>
  </>

  if (account.role === 'scout') {
    if (!account.verified) return <Alert severity="info">Waiting for scout verification.</Alert>
    return <>
      <Stack direction="row" sx={{ flexWrap: "wrap" }}>
        <Button component={Link} to="/firebase">Find athletes</Button>
        <Button component={Link} to="/firebase/shortlist">Shortlist</Button>
        <Button component={Link} to="/firebase/requests">Requests</Button>
      </Stack>
      <Routes>
        <Route index element={<ScoutSearch />} />
        <Route path="shortlist" element={<ShortlistPage />} />
        <Route path="requests" element={<RequestsPage />} />
        <Route path="*" element={<Navigate to="/firebase" replace />} />
      </Routes>
    </>
  }

  if (account.role === 'admin') return <AdminPage />
  return <Alert severity="error">Your account has an unknown role. Contact the site administrator.</Alert>
}

function BackendPages() {
  const { user, account, loading, error } = useContext(AuthContext)
  const action = useAction()

  return <Container maxWidth="md" sx={{ py: 4 }}>
    <Stack spacing={3}>
      <Stack direction="row" sx={{ justifyContent: "space-between", alignItems: "center", gap: 1 }}>
        <Typography component="h1" variant="h4">SportFolio</Typography>
        {user && <Button disabled={action.busy} onClick={() => action.run(logOut)}>Sign out</Button>}
      </Stack>
      <ActionStatus action={action} />
      {loading && <CircularProgress size={26} aria-label="Checking session" />}
      {error && <Alert severity="error">{readableError(error)} Refresh or sign in again.</Alert>}
      {!loading && !error && (user
        ? account ? <Dashboard key={user.uid} account={account} /> : <FinishSignup key={user.uid} />
        : <SignInPage />)}
    </Stack>
  </Container>
}

export default function FirebaseBackend() {
  if (!configured) return <Container maxWidth="sm" sx={{ py: 4 }}>
    <Alert severity="error">Fill in your Firebase web configuration in .env.local, then restart Vite.</Alert>
  </Container>

  return <AuthProvider><BackendPages /></AuthProvider>
}
