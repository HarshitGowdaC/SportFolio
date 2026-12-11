import { useCallback, useContext, useState } from 'react'
import { Alert, Button, Checkbox, Divider, FormControlLabel, MenuItem, Stack, TextField, Typography } from '@mui/material'
import { ageGroups, loadAthlete, saveAthlete } from './api.js'
import { AuthContext } from './auth-context.js'
import { ActionStatus, ResourceStatus } from './FormState.jsx'
import { storageEnabled } from './firebase.js'
import { useAction, useResource } from './hooks.js'
import { VideoEditor } from './VideoPanel.jsx'

const profileFields = [
  ['name', 'Athlete name', 80], ['sport', 'Sport', 60],
  ['district', 'District', 80], ['state', 'State', 80],
]

const contactFields = [
  ['phone', 'Athlete phone (private)', 24, 'tel'],
  ['dob', 'Date of birth (private)', null, 'date'],
  ['guardianName', 'Guardian or authorized contact name', 80],
  ['guardianPhone', 'Guardian or authorized contact phone', 24, 'tel'],
]

function ProfileEditor({ uid, initial }) {
  const [form, setForm] = useState({ ...initial, links: initial.videoUrls.join('\n') })
  const action = useAction()

  function change(key, value) {
    setForm((current) => ({ ...current, [key]: value }))
  }

  function renderField([key, label, maxLength, type]) {
    return <TextField key={key} label={label} required={profileFields.some((item) => item[0] === key)}
      value={form[key]} type={type} onChange={(event) => change(key, event.target.value)}
      slotProps={{ htmlInput: { maxLength }, inputLabel: { shrink: type === 'date' || undefined } }} />
  }

  function submit(event) {
    event.preventDefault()
    action.run(() => saveAthlete(uid, { ...form, videoUrls: form.links.split(/\r?\n/) }), 'Profile saved.')
  }

  return <Stack spacing={3}>
    <Stack component="form" spacing={2} onSubmit={submit}>
      <Typography variant="h5">Athlete profile</Typography>
      {profileFields.map(renderField)}
      <TextField select label="Age group" value={form.ageGroup}
        onChange={(event) => change('ageGroup', event.target.value)}>
        {ageGroups.map((age) => <MenuItem key={age} value={age}>{age}</MenuItem>)}
      </TextField>
      <TextField label="Bio" multiline value={form.bio} onChange={(event) => change('bio', event.target.value)}
        slotProps={{ htmlInput: { maxLength: 1000 } }} />
      <TextField label="YouTube links" helperText="One link per line, up to three." multiline value={form.links}
        onChange={(event) => change('links', event.target.value)} />
      <FormControlLabel label="I have permission to publish this profile and its videos"
        control={<Checkbox checked={form.guardianConsent} onChange={(event) => {
          const consent = event.target.checked
          setForm((current) => ({ ...current, guardianConsent: consent, published: current.published && consent }))
        }} />} />
      <FormControlLabel label="Publish to verified scouts"
        control={<Checkbox checked={form.published} disabled={!form.guardianConsent}
          onChange={(event) => change('published', event.target.checked)} />} />
      <Divider />
      <Alert severity="info">Accepting a request shares the authorized contact name and phone with that verified scout.</Alert>
      {contactFields.map(renderField)}
      <ActionStatus action={action} />
      <Button type="submit" variant="contained" disabled={action.busy}>Save profile</Button>
    </Stack>
    {storageEnabled && <VideoEditor uid={uid} />}
  </Stack>
}

export default function AthletePage() {
  const { user, account } = useContext(AuthContext)
  const load = useCallback(() => loadAthlete(user.uid, account.name), [user.uid, account.name])
  const resource = useResource(load)

  if (!resource.value) return <ResourceStatus resource={resource} />
  return <ProfileEditor uid={user.uid} initial={resource.value} />
}
