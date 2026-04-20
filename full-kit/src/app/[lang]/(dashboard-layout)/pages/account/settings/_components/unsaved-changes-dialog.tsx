"use client"

import { useRouter } from "next/navigation"

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"

import { useSettingsFormContext } from "../_contexts/settings-form-context"

export function UnsavedChangesDialog() {
  const router = useRouter()
  const {
    showConfirmDialog,
    setShowConfirmDialog,
    pendingNavigation,
    confirmNavigation,
    cancelNavigation,
  } = useSettingsFormContext()

  function handleLeave() {
    confirmNavigation()
    if (pendingNavigation) {
      router.push(pendingNavigation)
    }
  }

  function handleStay() {
    cancelNavigation()
  }

  return (
    <AlertDialog open={showConfirmDialog} onOpenChange={setShowConfirmDialog}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>You have unsaved changes</AlertDialogTitle>
          <AlertDialogDescription>
            You have made changes to this form that haven&apos;t been saved.
            If you leave now, your changes will be lost.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel onClick={handleStay}>Stay</AlertDialogCancel>
          <AlertDialogAction onClick={handleLeave}>
            Leave without saving
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
