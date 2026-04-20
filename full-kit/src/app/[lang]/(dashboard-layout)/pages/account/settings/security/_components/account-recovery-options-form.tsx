"use client"

import { useEffect } from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"

import type { ComponentProps } from "react"
import type { AccountRecoveryOptionsFormType, UserType } from "../../../types"

import { AccountRecoveryOptionsSchema } from "../_schemas/account-recovery-options-schema"
import { useSettingsFormContext } from "../../_contexts/settings-form-context"

import { toast } from "@/hooks/use-toast"
import { Button, ButtonLoading } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

async function saveAccountRecoveryOptions(
  _data: AccountRecoveryOptionsFormType
): Promise<{ success: boolean; error?: string }> {
  await new Promise((resolve) => setTimeout(resolve, 1500))

  if (Math.random() > 0.7) {
    return { success: false, error: "Failed to save recovery options. Please try again." }
  }

  return { success: true }
}

interface AccountRecoveryOptionsFormProps extends ComponentProps<"form"> {
  user: UserType
}

export function AccountRecoveryOptionsForm({
  user,
}: AccountRecoveryOptionsFormProps) {
  const form = useForm<AccountRecoveryOptionsFormType>({
    resolver: zodResolver(AccountRecoveryOptionsSchema),
    mode: "onBlur",
    reValidateMode: "onChange",
    defaultValues: {
      option: user.accountReoveryOption,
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

  async function onSubmit(data: AccountRecoveryOptionsFormType) {
    const result = await saveAccountRecoveryOptions(data)

    if (result.success) {
      toast({
        title: "Recovery Options Saved",
        description: "Your account recovery options have been updated successfully.",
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
          name="option"
          render={({ field }) => (
            <FormItem>
              <FormControl>
                <RadioGroup
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                  className="flex flex-col space-y-2"
                >
                  <FormItem>
                    <div className="flex items-center gap-x-2">
                      <FormControl>
                        <RadioGroupItem value="email" />
                      </FormControl>
                      <FormLabel>Email Recovery</FormLabel>
                    </div>
                    <FormDescription>
                      Receive a password reset link or recovery instructions
                      sent to your registered email address.
                    </FormDescription>
                  </FormItem>
                  <FormItem>
                    <div className="flex items-center gap-x-2">
                      <FormControl>
                        <RadioGroupItem value="sms" />
                      </FormControl>
                      <FormLabel>SMS Recovery</FormLabel>
                    </div>
                    <FormDescription>
                      Receive a code or recovery instructions via SMS to your
                      registered mobile phone number.
                    </FormDescription>
                  </FormItem>
                  <FormItem>
                    <div className="flex items-center gap-x-2">
                      <FormControl>
                        <RadioGroupItem value="codes" />
                      </FormControl>
                      <FormLabel>Recovery Codes</FormLabel>
                    </div>
                    <FormDescription>
                      Use pre-generated recovery codes that you saved when
                      setting up your account to regain access.
                    </FormDescription>
                  </FormItem>
                </RadioGroup>
              </FormControl>
              <FormMessage />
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
