import { useContext, useState } from 'react'
import { Alert, Button, MenuItem, Stack, TextField, Typography } from '@mui/material'
import { finishSignup, resetPassword, signIn, signInGoogle, signUp } from './api.js'
import { AuthContext } from './auth-context.js'
import { ActionStatus } from './FormState.jsx'
import { useAction } from './hooks.js'

export function SignInPage() {
  const [mode, setMode] = useState('signin')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const action = useAction()
  const title = { signin: 'Sign in', signup: 'Create account', reset: 'Reset password' }[mode]

  function submit(event) {
    event.preventDefault()
    if (mode === 'reset') {
      action.run(() => resetPassword(email), 'If the account exists, check your email for a reset link.')
    } else {
      action.run(() => (mode === 'signup' ? signUp : signIn)(email, password))
    }
  }

  return <Stack component="form" spacing={2} onSubmit={submit} sx={{ maxWidth: 440 }}>
    <Typography variant="h5">{title}</Typography>
    <TextField label="Email" type="email" required autoComplete="email" value={email}
      onChange={(event) => setEmail(event.target.value)} />
    {mode !== 'reset' && <TextField label="Password" type="password" required
      autoComplete={mode === 'signup' ? 'new-password' : 'current-password'} value={password}
      slotProps={{ htmlInput: { minLength: mode === 'signup' ? 6 : 1 } }}
      onChange={(event) => setPassword(event.target.value)} />}
    <ActionStatus action={action} />
    <Button type="submit" variant="contained" disabled={action.busy}>{title}</Button>
    {mode !== 'reset' && <Button disabled={action.busy} onClick={() => action.run(signInGoogle)}>
      Continue with Google
    </Button>}
    {mode !== 'signin' && <Button disabled={action.busy} onClick={() => setMode('signin')}>Back to sign in</Button>}
    {mode === 'signin' && <>
      <Button disabled={action.busy} onClick={() => setMode('signup')}>Create account</Button>
      <Button disabled={action.busy} onClick={() => setMode('reset')}>Forgot password?</Button>
    </>}
  </Stack>
}

export function FinishSignup() {
  const { user } = useContext(AuthContext)
  const [name, setName] = useState(user.displayName ?? '')
  const [role, setRole] = useState('')
  const action = useAction()

  function submit(event) {
    event.preventDefault()
    action.run(async () => {
      if (!name.trim() || !role) throw new Error('Enter a display name and choose a role.')
      await finishSignup(user.uid, name, role)
    })
  }

  return <Stack component="form" onSubmit={submit} spacing={2} sx={{ maxWidth: 440 }}>
    <Typography variant="h5">Set up your account</Typography>
    <TextField label="Display name" required value={name} slotProps={{ htmlInput: { maxLength: 80 } }}
      onChange={(event) => setName(event.target.value)} />
    <TextField label="Account type" select required value={role}
      onChange={(event) => setRole(event.target.value)}>
      <MenuItem value="athlete">Athlete</MenuItem>
      <MenuItem value="scout">Scout</MenuItem>
    </TextField>
    {role === 'scout' && <Alert severity="info">A SportFolio administrator must verify your scout account.</Alert>}
    <ActionStatus action={action} />
    <Button type="submit" variant="contained" disabled={action.busy}>Continue</Button>
  </Stack>
}
