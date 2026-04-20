import type { ReactNode } from "react"

import { SettingsFormProvider } from "./_contexts/settings-form-context"
import { NavList } from "./_components/nav-list"
import { UnsavedChangesDialog } from "./_components/unsaved-changes-dialog"

export default function SettingsLayout({ children }: { children: ReactNode }) {
  return (
    <SettingsFormProvider>
      <div className="container grid w-full items-start gap-6 p-4 md:grid-cols-[180px_1fr]">
        <div className="grid gap-6">
          <h1 className="text-3xl font-semibold">Settings</h1>
          <NavList />
        </div>
        <div className="grid gap-6">{children}</div>
      </div>
      <UnsavedChangesDialog />
    </SettingsFormProvider>
  )
}
