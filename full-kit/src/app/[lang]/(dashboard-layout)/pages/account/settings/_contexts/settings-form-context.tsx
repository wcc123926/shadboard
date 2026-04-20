"use client"

import { createContext, useContext, useState, useCallback, useRef } from "react"

import type { ReactNode } from "react"

interface SettingsFormContextType {
  isDirty: boolean
  setIsDirty: (dirty: boolean) => void
  pendingNavigation: string | null
  setPendingNavigation: (url: string | null) => void
  showConfirmDialog: boolean
  setShowConfirmDialog: (show: boolean) => void
  confirmNavigation: () => void
  cancelNavigation: () => void
}

const SettingsFormContext = createContext<SettingsFormContextType | undefined>(
  undefined
)

export function SettingsFormProvider({ children }: { children: ReactNode }) {
  const [isDirty, setIsDirty] = useState(false)
  const [pendingNavigation, setPendingNavigation] = useState<string | null>(
    null
  )
  const [showConfirmDialog, setShowConfirmDialog] = useState(false)
  const pendingNavigationRef = useRef<string | null>(null)

  const handleSetIsDirty = useCallback((dirty: boolean) => {
    setIsDirty(dirty)
  }, [])

  const handleSetPendingNavigation = useCallback((url: string | null) => {
    pendingNavigationRef.current = url
    setPendingNavigation(url)
  }, [])

  const handleSetShowConfirmDialog = useCallback((show: boolean) => {
    setShowConfirmDialog(show)
  }, [])

  const confirmNavigation = useCallback(() => {
    setShowConfirmDialog(false)
    setIsDirty(false)
    pendingNavigationRef.current = null
    setPendingNavigation(null)
  }, [])

  const cancelNavigation = useCallback(() => {
    setShowConfirmDialog(false)
    pendingNavigationRef.current = null
    setPendingNavigation(null)
  }, [])

  return (
    <SettingsFormContext.Provider
      value={{
        isDirty,
        setIsDirty: handleSetIsDirty,
        pendingNavigation,
        setPendingNavigation: handleSetPendingNavigation,
        showConfirmDialog,
        setShowConfirmDialog: handleSetShowConfirmDialog,
        confirmNavigation,
        cancelNavigation,
      }}
    >
      {children}
    </SettingsFormContext.Provider>
  )
}

export function useSettingsFormContext() {
  const context = useContext(SettingsFormContext)
  if (context === undefined) {
    throw new Error(
      "useSettingsFormContext must be used within a SettingsFormProvider"
    )
  }
  return context
}
