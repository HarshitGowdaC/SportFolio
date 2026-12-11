import { useEffect, useState } from 'react'

export function readableError(error) {
  const messages = {
    'auth/invalid-credential': 'Email or password is incorrect.',
    'auth/email-already-in-use': 'That email is registered. Sign in or reset your password.',
    'auth/popup-closed-by-user': 'Google sign-in was closed. Try again.',
    'auth/popup-blocked': 'Allow pop-ups for this site and try again.',
    'auth/unauthorized-domain': 'Add this hostname to Firebase Authentication → Settings → Authorized domains.',
    'permission-denied': 'Firebase denied access. Check your account role, scout verification, or the published rules.',
    'storage/object-not-found': 'This athlete has no uploaded highlight.',
    'storage/unauthorized': 'You do not currently have access to this video.',
  }
  return messages[error.code] || error.message || 'Something went wrong. Try again.'
}

export function useAction() {
  const [state, setState] = useState({ busy: false, error: '', notice: '' })

  async function run(action, notice = '') {
    setState({ busy: true, error: '', notice: '' })
    try {
      await action()
      setState({ busy: false, error: '', notice })
    } catch (error) {
      setState({ busy: false, error: readableError(error), notice: '' })
    }
  }

  return { ...state, run }
}

export function useResource(load) {
  const [revision, setRevision] = useState(0)
  const [result, setResult] = useState(null)

  useEffect(() => {
    let active = true
    Promise.resolve().then(load).then(
      (value) => { if (active) setResult({ load, revision, value }) },
      (error) => { if (active) setResult({ load, revision, error: readableError(error) }) }
    )
    return () => { active = false }
  }, [load, revision])

  const current = result?.load === load && result.revision === revision
  return {
    loading: !current,
    value: current ? result.value : undefined,
    error: current ? result.error : '',
    reload: () => setRevision((value) => value + 1),
  }
}
