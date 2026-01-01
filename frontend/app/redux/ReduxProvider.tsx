"use client"

import { Provider, useDispatch } from "react-redux"
import { store } from "./store"
import { useGetMeQuery } from "./api/authApi"
import { setCredentials } from "./slices/authSlice"
import { useEffect } from "react"

const AuthListener = ({ children }: { children: React.ReactNode }) => {
  const { data: user } = useGetMeQuery(undefined, {
    skip: typeof window === "undefined" || !localStorage.getItem("accessToken"),
  })
  const dispatch = useDispatch()

  useEffect(() => {
    if (user) {
      dispatch(setCredentials(user))
    }
  }, [user, dispatch])

  return <>{children}</>
}

export default function ReduxProvider({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <Provider store={store}>
      <AuthListener>{children}</AuthListener>
    </Provider>
  )
}
