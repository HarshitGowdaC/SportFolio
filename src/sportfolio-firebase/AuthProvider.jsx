import { useEffect, useState } from 'react'
import { onAuthStateChanged } from 'firebase/auth'
import { auth } from './firebase.js'
import { watchAccount } from './api.js'

import { AuthContext } from './auth-context.js'

export default function AuthProvider({ children }) {
  const [session, setSession] = useState({ loading: true })

  useEffect(() => {
    let stopAccount = () => {}
    const stopAuth = onAuthStateChanged(auth, (user) => {
      stopAccount()
      if (!user) {
        setSession({ loading: false, user: null })
        return
      }
      setSession({ loading: true, user })
      stopAccount = watchAccount(user.uid, (account) => {
        setSession({ loading: false, user, account })
      }, (error) => setSession({ loading: false, user, error }))
    }, (error) => setSession({ loading: false, error }))

    return () => {
      stopAuth()
      stopAccount()
    }
  }, [])

  return <AuthContext.Provider value={session}>{children}</AuthContext.Provider>
}
