import { useCallback, useContext, useState } from 'react'
import { Alert, Button, Card, CardContent, MenuItem, Stack, TextField, Typography } from '@mui/material'
import {
  addToShortlist, ageGroups, findAthletes, loadShortlist, removeFromShortlist, sendContactRequest,
} from './api.js'
import { AuthContext } from './auth-context.js'
import { storageEnabled } from './firebase.js'
import { ActionStatus, ResourceStatus } from './FormState.jsx'
import { useAction, useResource } from './hooks.js'
import { VideoPlayer } from './VideoPanel.jsx'

function ProfileCard({ profile, shortlisted, onChange }) {
  const { user, account } = useContext(AuthContext)
  const [message, setMessage] = useState('')
  const action = useAction()

  function requestContact(event) {
    event.preventDefault()
    action.run(async () => {
      if (!message.trim()) throw new Error('Enter a message.')
      await sendContactRequest(user.uid, account.name, profile.id, message)
      setMessage('')
    }, 'Request sent. Check Requests for the response.')
  }

  function toggleShortlist() {
    action.run(async () => {
      await (shortlisted ? removeFromShortlist : addToShortlist)(user.uid, profile.id)
      onChange?.()
    }, shortlisted ? 'Removed from shortlist.' : 'Saved to shortlist.')
  }

  return <Card variant="outlined">
    <CardContent>
      <Stack spacing={2}>
        {profile.unavailable ? <Typography>Profile is currently unavailable.</Typography> : <>
          <Typography variant="h6">{profile.name}</Typography>
          <Typography>
            {[profile.sport, profile.district, profile.state, profile.ageGroup].filter(Boolean).join(' · ')}
          </Typography>
          {profile.bio && <Typography>{profile.bio}</Typography>}
          {(profile.videoUrls ?? []).filter((url) => /^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/.test(url))
            .map((url, index) => <Button key={index} href={url} target="_blank" rel="noopener noreferrer">
              YouTube video {index + 1}
            </Button>)}
          {storageEnabled && <VideoPlayer uid={profile.id} />}
          <Stack component="form" spacing={1} onSubmit={requestContact}>
            <TextField label="Contact request message" value={message} required
              onChange={(event) => setMessage(event.target.value)}
              slotProps={{ htmlInput: { maxLength: 350 } }} />
            <Button disabled={action.busy} type="submit">Request contact</Button>
          </Stack>
        </>}
        <Button disabled={action.busy} onClick={toggleShortlist}>
          {shortlisted ? 'Remove from shortlist' : 'Save to shortlist'}
        </Button>
        <ActionStatus action={action} />
      </Stack>
    </CardContent>
  </Card>
}

const emptyFilters = { sport: '', district: '', ageGroup: '' }

export function ScoutSearch() {
  const [draft, setDraft] = useState(emptyFilters)
  const [search, setSearch] = useState({ filters: emptyFilters, after: null })
  const load = useCallback(() => findAthletes(search.filters, search.after), [search])
  const resource = useResource(load)

  function choose(field, value) {
    setDraft((current) => ({ ...current, [field]: value }))
  }

  return <Stack spacing={2}>
    <Typography variant="h5">Find athletes</Typography>
    <Stack component="form" spacing={2} onSubmit={(event) => {
      event.preventDefault()
      setSearch({ filters: draft, after: null })
    }}>
      <TextField label="Sport" value={draft.sport} onChange={(event) => choose('sport', event.target.value)} />
      <TextField label="District" value={draft.district} onChange={(event) => choose('district', event.target.value)} />
      <TextField label="Age group" select value={draft.ageGroup} onChange={(event) => choose('ageGroup', event.target.value)}>
        <MenuItem value="">All age groups</MenuItem>
        {ageGroups.map((age) => <MenuItem key={age} value={age}>{age}</MenuItem>)}
      </TextField>
      <Button type="submit" variant="contained">Search</Button>
    </Stack>
    <ResourceStatus resource={resource} />
    {resource.value && <>
      {resource.value.athletes.length === 0 && <Alert severity="info">
        No matches. Sport and district use the exact spelling and capitalization in the athlete profile.
      </Alert>}
      {resource.value.athletes.map((profile) => <ProfileCard key={profile.id} profile={profile} />)}
      <Stack direction="row" spacing={1}>
        {search.after && <Button onClick={() => setSearch({ ...search, after: null })}>First page</Button>}
        {resource.value.next && <Button onClick={() => setSearch({ ...search, after: resource.value.next })}>Next page</Button>}
      </Stack>
    </>}
  </Stack>
}

export function ShortlistPage() {
  const { user } = useContext(AuthContext)
  const load = useCallback(() => loadShortlist(user.uid), [user.uid])
  const resource = useResource(load)

  return <Stack spacing={2}>
    <Typography variant="h5">Shortlist</Typography>
    <ResourceStatus resource={resource} />
    {resource.value?.length === 0 && <Alert severity="info">Your shortlist is empty.</Alert>}
    {resource.value?.map((profile) => <ProfileCard key={profile.id} profile={profile}
      shortlisted onChange={resource.reload} />)}
  </Stack>
}
