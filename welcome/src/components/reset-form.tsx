"use client"

import { cn } from "cn"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { forgetPassword, resetPassword } from "@/app/api/auth/AuthService"
import InputOTP, { InputOTPGroup, InputOTPSlot } from "./ui/input-otp"
import { Button } from "./ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./ui/dialog"
import { useState } from "react"
import { changePassword } from "@/app/api/auth/AuthService"


export function ResetForm({
  className,
  ...props
}: React.ComponentProps<"form">) {

  const [email,setEmail] = useState("");
  const [dialog,setDialog] = useState(false);
  const [verified, setVerified] = useState(false);

  const handleSubmitButtonClick = async (event:React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)

    const email = String(formData.get("email"))

    const data = await forgetPassword(email)

    if (data){
      setEmail(email)
      setDialog(true);
    }

}

async function handleResetPasswordClick(otp: number){

    const secondSendData = await resetPassword(email,otp);
    if (secondSendData){
        setVerified(true);
    }
}

  const changeNewPassword = async (event:React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)
    const newPassword = String(formData.get("passwordReset"))
    const newPasswordRepeat = String(formData.get("passwordConfirm"))

    await changePassword(email,newPassword,newPasswordRepeat);

  }
  
  function handleStateChange(isOpen: boolean){
  
    if (!isOpen){
      setEmail("");
      setVerified(false);
      setDialog(false);
    }
      setDialog(isOpen);
  }

  return (
    <form onSubmit={handleSubmitButtonClick} className={cn("flex flex-col gap-6", className)} {...props}>
      <FieldGroup>
        <div className="flex flex-col items-center gap-1 text-center">
          <h1 className="text-2xl font-bold">Reset your email password</h1>
          <p className="text-sm text-balance text-muted-foreground">
            Please enter your email to initiate the reset password procedure
          </p>
        </div>
        <Field>
          <FieldLabel htmlFor="email">Email</FieldLabel>
          <Input id="email" name="email" placeholder="m@example.com" required />
          <FieldDescription>
          </FieldDescription>
        </Field>
      </FieldGroup>
            <Dialog open={dialog} onOpenChange={handleStateChange} >      
          <Button>Reset Password</Button>
  <DialogContent>
    {verified ? (
        <form onSubmit={changeNewPassword} className={cn("flex flex-col gap-6", className)}>
        <FieldGroup>
        <div className="flex flex-col items-center gap-1 text-center">
          <h1 className="text-2xl font-bold">Reset password</h1>
          <p className="text-sm text-balance text-muted-foreground">
            Please enter your new password to reset
          </p>
        </div>
        <Field>
          <FieldLabel htmlFor="passwordReset">Password</FieldLabel>
          <Input id="passwordReset" name="passwordReset" placeholder="123" required />
          <FieldDescription>
          </FieldDescription>
             <FieldLabel htmlFor="passwordConfirm">Password</FieldLabel>
          <Input id="passwordConfirm" name="passwordConfirm" placeholder="123" required />
          <FieldDescription>
          </FieldDescription>
        </Field>
      </FieldGroup>
       <Button>Reset Password</Button>
      </form>
    ): (
 <DialogHeader>
      <DialogTitle>Please enter your one time password</DialogTitle>
       <InputOTP id= "otp" name= "otp" maxLength={6}  onComplete={handleResetPasswordClick} >
             <InputOTPGroup>
              <InputOTPSlot index={0} />
              <InputOTPSlot index={1} />
              <InputOTPSlot index={2} />
              <InputOTPSlot index={3} />
              <InputOTPSlot index={4} />
              <InputOTPSlot index={5} />
            </InputOTPGroup>
      </InputOTP>
    </DialogHeader>
    )}
  </DialogContent>
</Dialog>        
    </form>
  )
}
