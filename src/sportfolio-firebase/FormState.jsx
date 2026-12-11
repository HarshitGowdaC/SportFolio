import { Alert, Button, CircularProgress, Stack } from '@mui/material'

export function ActionStatus({ action }) {
  return <>
    {action.error && <Alert severity="error">{action.error}</Alert>}
    {action.notice && <Alert severity="success">{action.notice}</Alert>}
  </>
}

export function ResourceStatus({ resource }) {
  if (resource.loading) return <CircularProgress size={26} aria-label="Loading" />
  if (!resource.error) return null
  return <Stack spacing={1}>
    <Alert severity="error">{resource.error}</Alert>
    <Button onClick={resource.reload}>Retry</Button>
  </Stack>
}
