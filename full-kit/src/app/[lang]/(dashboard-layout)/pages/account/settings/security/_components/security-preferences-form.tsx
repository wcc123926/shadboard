"use client"

import { useEffect } from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"

import type { ComponentProps } from "react"
import type { SecurityPreferencesFormType, UserType } from "../../../types"

import { SecurityPreferencesSchema } from "../_schemas/security-preferences-form-schema"
import { useSettingsFormContext } from "../../_contexts/settings-form-context"

import { toast } from "@/hooks/use-toast"
import { Button, ButtonLoading } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
} from "@/components/ui/form"

async function saveSecurityPreferences(
  _data: SecurityPreferencesFormType
): Promise<{ success: boolean; error?: string }> {
  await new Promise((resolve) => setTimeout(resolve, 1500))

  if (Math.random() > 0.7) {
    return { success: false, error: "Failed to save security preferences. Please try again." }
  }

  return { success: true }
}

interface SecurityPreferencesFormProps extends ComponentProps<"form"> {
  user: UserType
}

export function SecurityPreferencesForm({
  user,
}: SecurityPreferencesFormProps) {
  const form = useForm<SecurityPreferencesFormType>({
    resolver: zodResolver(SecurityPreferencesSchema),
    mode: "onBlur",
    reValidateMode: "onChange",
    defaultValues: {
      twoFactorAuth: user.twoFactorAuth,
      loginAlerts: user.loginAlerts,
    },
  })

  const { isSubmitting, isDirty } = form.formState
  const isDisabled = isSubmitting || !isDirty
  const { setIsDirty } = useSettingsFormContext()

  useEffect(() => {
    if (isDirty) {
      setIsDirty(true)
    }
  }, [isDirty, setIsDirty])

  useEffect(() => {
    function handleBeforeUnload(e: BeforeUnloadEvent) {
      if (isDirty) {
        e.preventDefault()
        e.returnValue = ""
        return ""
      }
    }

    window.addEventListener("beforeunload", handleBeforeUnload)
    return () => window.removeEventListener("beforeunload", handleBeforeUnload)
  }, [isDirty])

  async function onSubmit(data: SecurityPreferencesFormType) {
    const result = await saveSecurityPreferences(data)

    if (result.success) {
      toast({
        title: "Security Preferences Saved",
        description: "Your security preferences have been updated successfully.",
      })

      form.reset(data)
    } else {
      toast({
        variant: "destructive",
        title: "Save Failed",
        description: result.error || "An error occurred while saving.",
      })
    }
  }

  function handleResetForm() {
    form.reset()
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-y-3">
        <FormField
          control={form.control}
          name="twoFactorAuth"
          render={({ field }) => (
            <FormItem>
              <div className="flex items-center gap-x-2">
                <FormControl>
                  <Checkbox
                    checked={field.value}
                    onCheckedChange={field.onChange}
                  />
                </FormControl>
                <FormLabel>Enable 2-Step Authentication</FormLabel>
              </div>
              <FormDescription>
                Add an extra security layer with 2-step authentication for
                better account protection.
              </FormDescription>
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="loginAlerts"
          render={({ field }) => (
            <FormItem>
              <div className="flex items-center gap-x-2">
                <FormControl>
                  <Checkbox
                    checked={field.value}
                    onCheckedChange={field.onChange}
                  />
                </FormControl>
                <FormLabel>Login Alerts</FormLabel>
              </div>
              <FormDescription>
                Receive notifications for login activities to stay informed
                about access to your account.
              </FormDescription>
            </FormItem>
          )}
        />

        <div className="flex gap-x-2 mt-2">
          <ButtonLoading
            isLoading={isSubmitting}
            disabled={isDisabled}
            className="w-fit"
          >
            Save
          </ButtonLoading>
          <Button
            type="reset"
            variant="secondary"
            className="w-fit"
            disabled={isDisabled}
            onClick={handleResetForm}
          >
            Reset
          </Button>
        </div>
      </form>
    </Form>
  )
}
