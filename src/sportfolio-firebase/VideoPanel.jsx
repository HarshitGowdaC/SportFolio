import { useEffect, useRef, useState } from 'react'
import { Button, LinearProgress, Stack } from '@mui/material'
import { deleteVideo, downloadVideo, uploadVideo } from './video.js'
import { ActionStatus } from './FormState.jsx'
import { useAction } from './hooks.js'

export function VideoPlayer({ uid }) {
  const action = useAction()
  const [blob, setBlob] = useState(null)
  const video = useRef(null)

  useEffect(() => {
    if (!blob) return
    const element = video.current
    const url = URL.createObjectURL(blob)
    element.src = url
    return () => {
      element.removeAttribute('src')
      URL.revokeObjectURL(url)
    }
  }, [blob])

  return <Stack spacing={1}>
    {blob
      ? <><video ref={video} controls style={{ width: '100%', maxWidth: 480 }} />
        <Button onClick={() => setBlob(null)}>Close video</Button></>
      : <Button disabled={action.busy} onClick={() => action.run(async () => setBlob(await downloadVideo(uid)))}>
        {action.busy ? 'Loading highlight…' : 'Load uploaded highlight'}
      </Button>}
    <ActionStatus action={action} />
  </Stack>
}

export function VideoEditor({ uid }) {
  const action = useAction()
  const [progress, setProgress] = useState(null)
  const input = useRef(null)

  function upload() {
    action.run(async () => {
      setProgress(0)
      try {
        await uploadVideo(uid, input.current.files[0], setProgress)
        input.current.value = ''
      } finally {
        setProgress(null)
      }
    }, 'Highlight uploaded.')
  }

  return <Stack spacing={1}>
    <label>Highlight video (MP4 or WebM, up to 50 MiB)
      <input type="file" accept="video/mp4,video/webm" ref={input} disabled={action.busy} />
    </label>
    {progress !== null && <LinearProgress variant="determinate" value={progress} aria-label="Upload progress" />}
    <Stack direction="row" spacing={1}>
      <Button disabled={action.busy} onClick={upload}>Upload or replace</Button>
      <Button disabled={action.busy} onClick={() => action.run(() => deleteVideo(uid), 'Highlight deleted.')}>
        Delete highlight
      </Button>
    </Stack>
    <ActionStatus action={action} />
  </Stack>
}
