import { useCallback, useContext, useState } from 'react'
import { Alert, Button, Card, CardContent, Stack, Typography } from '@mui/material'
import { decideRequest, loadApprovedContact, loadRequests } from './api.js'
import { AuthContext } from './auth-context.js'
import { ActionStatus, ResourceStatus } from './FormState.jsx'
import { useAction, useResource } from './hooks.js'

function ContactRequest({ item, role, onChange }) {
  const [contact, setContact] = useState(null)
  const action = useAction()

  function update(status) {
    action.run(async () => {
      await decideRequest(item.id, status)
      onChange()
    })
  }

  function showContact() {
    if (contact) {
      setContact(null)
    } else {
      action.run(async () => {
        const approvedContact = await loadApprovedContact(item.athleteId)
        if (!approvedContact?.guardianPhone) throw new Error('The athlete has no contact details to share.')
        setContact(approvedContact)
      })
    }
  }

  return <Card variant="outlined"><CardContent><Stack spacing={1.5}>
    <Typography variant="h6">{role === 'athlete' ? item.scoutName : 'Request to athlete ' + item.athleteId}</Typography>
    <Typography>{item.message}</Typography>
    <Typography>Status: {item.status}</Typography>
    {role === 'athlete' && item.status === 'pending' && <>
      <Typography variant="body2">Publish your profile and save the authorized contact name and phone before accepting.</Typography>
      <Stack direction="row" spacing={1}>
        <Button disabled={action.busy} onClick={() => update('accepted')}>Accept</Button>
        <Button disabled={action.busy} onClick={() => update('declined')}>Decline</Button>
      </Stack>
    </>}
    {role === 'athlete' && item.status === 'accepted' &&
      <Button disabled={action.busy} onClick={() => update('declined')}>Revoke contact access</Button>}
    {role === 'scout' && item.status === 'accepted' && <Button disabled={action.busy} onClick={showContact}>
      {contact ? 'Hide contact' : 'Show approved contact'}
    </Button>}
    {contact && <Typography>{contact.guardianName} · {contact.guardianPhone}</Typography>}
    <ActionStatus action={action} />
  </Stack></CardContent></Card>
}

export default function RequestsPage() {
  const { user, account } = useContext(AuthContext)
  const load = useCallback(() => loadRequests(user.uid, account.role), [user.uid, account.role])
  const resource = useResource(load)

  return <Stack spacing={2}>
    <Typography variant="h5">Contact requests</Typography>
    <Button onClick={resource.reload}>Refresh requests</Button>
    <ResourceStatus resource={resource} />
    {resource.value?.length === 0 && <Alert severity="info">No contact requests yet.</Alert>}
    {resource.value?.map((item) => <ContactRequest key={item.id} item={item}
      role={account.role} onChange={resource.reload} />)}
  </Stack>
}
