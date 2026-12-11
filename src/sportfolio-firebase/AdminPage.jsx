import { Alert, Button, Card, CardContent, Stack, Typography } from '@mui/material'
import { loadScouts, verifyScout } from './api.js'
import { ActionStatus, ResourceStatus } from './FormState.jsx'
import { useAction, useResource } from './hooks.js'

function ScoutApproval({ scout, onChange }) {
  const action = useAction()
  return <Card variant="outlined"><CardContent><Stack spacing={1}>
    <Typography variant="h6">{scout.name}</Typography>
    <Typography variant="body2">User ID: {scout.id}</Typography>
    <Typography>{scout.verified ? 'Verified' : 'Awaiting verification'}</Typography>
    <Button disabled={action.busy} onClick={() => action.run(async () => {
      await verifyScout(scout.id, !scout.verified)
      onChange()
    })}>{scout.verified ? 'Revoke verification' : 'Verify scout'}</Button>
    <ActionStatus action={action} />
  </Stack></CardContent></Card>
}

export default function AdminPage() {
  const resource = useResource(loadScouts)
  return <Stack spacing={2}>
    <Typography variant="h5">Scout verification</Typography>
    <Alert severity="info">Confirm each scout’s identity and affiliation before approving their account.</Alert>
    <ResourceStatus resource={resource} />
    {resource.value?.length === 0 && <Alert severity="info">No scout accounts yet.</Alert>}
    {resource.value?.map((scout) => <ScoutApproval key={scout.id} scout={scout} onChange={resource.reload} />)}
  </Stack>
}
