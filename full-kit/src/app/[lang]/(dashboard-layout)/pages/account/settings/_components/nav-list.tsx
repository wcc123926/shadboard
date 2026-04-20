"use client"

import { useParams, usePathname, useRouter } from "next/navigation"

import type { LocaleType } from "@/types"

import { linksData } from "../../_data/nav-list-links"
import { useSettingsFormContext } from "../_contexts/settings-form-context"

import { ensureLocalizedPathname } from "@/lib/i18n"
import { cn } from "@/lib/utils"

export function NavList() {
  const params = useParams()
  const pathname = usePathname()
  const router = useRouter()

  const locale = params.lang as LocaleType
  const { isDirty, setPendingNavigation, setShowConfirmDialog } =
    useSettingsFormContext()

  function handleNavigation(targetPathname: string) {
    if (isDirty && pathname !== targetPathname) {
      setPendingNavigation(targetPathname)
      setShowConfirmDialog(true)
    } else {
      router.push(targetPathname)
    }
  }

  return (
    <nav className="flex flex-wrap gap-4 text-sm text-muted-foreground md:flex-col">
      {linksData.map((link) => {
        const localizedPathname = ensureLocalizedPathname(link.href, locale)
        const isActive = pathname === localizedPathname

        return (
          <button
            key={link.title}
            type="button"
            onClick={() => handleNavigation(localizedPathname)}
            className={cn(
              "text-left transition-colors hover:text-primary",
              isActive && "font-semibold text-primary"
            )}
            aria-current={isActive ? "page" : undefined}
          >
            {link.title}
          </button>
        )
      })}
    </nav>
  )
}
