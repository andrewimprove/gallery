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
import { useEffect, useState } from "react"
import { changePassword } from "@/app/api/auth/AuthService"
import { Skeleton } from "./ui/skeleton"
import { Spinner } from "./ui/spinner"


export function ResetForm({
  className,
  ...props
}: React.ComponentProps<"form">) {

  const [email,setEmail] = useState("");   //set email state for email handling. 
  const [dialog,setDialog] = useState(false); 
  const [verified, setVerified] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [seconds, setSeconds] = useState(0); 

  const [loading, setLoading] = useState(false);
  const [secondLoading, setSecondLoading] = useState(false);
  const [thirdLoading, setThirdLoading] = useState(false);


   function padTime(time:number){
    return String(time).length === 1 ? `0${time}` : `${time}`;
  }



  const handleSubmitButtonClick = async (event:React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setLoading(true);

    const formData = new FormData(event.currentTarget)
    const email = String(formData.get("email"))
    const data = await forgetPassword(email)
    setLoading(false);

  
    if (data){
      setEmail(email)
      setDialog(true);
      setErrorMessage("");
      setSeconds(5);
    }
    else{
      setErrorMessage("Please check email and try again");
    }



}

  function resetState(){
      setEmail("");
      setVerified(false);
      setDialog(false);
      setErrorMessage("");
  }

  
async function handleResetPasswordClick(otp: number){

    const secondSendData = await resetPassword(email,otp);
    if (secondSendData){
        setVerified(true);
        setErrorMessage("");
    }
    else{
      setErrorMessage("Please enter the correct OTP");
    }
}

  const changeNewPassword = async (event:React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)
    const newPassword = String(formData.get("passwordReset"))
    const newPasswordRepeat = String(formData.get("passwordConfirm"))

    if (newPassword == newPasswordRepeat){
      setThirdLoading(true);
      const data = await changePassword(email,newPassword,newPasswordRepeat);
      setThirdLoading(false);
      if(data){
      resetState();
    }
     }else{
      setErrorMessage("Please try and change your password again");
    }
  }
 
  function handleStateChange(isOpen: boolean){
    if (!isOpen){
      resetState();
    }
      setDialog(isOpen);
  }

   useEffect(() => {
    const timer = setTimeout( ()=> {
      if (dialog && seconds > 0){
        setSeconds(seconds - 1)
      }
    },1000);
    return () => clearTimeout(timer);
  },[dialog,seconds])
  

  function formatTime(seconds:number){
    const minutes = Math.floor(seconds/60);
    const remainingSeconds = seconds % 60;
    return `${padTime(minutes)}:${padTime(remainingSeconds)}`;
  }

  async function resetOTP(){
    setSecondLoading(true);
    const data = await forgetPassword(email);
    setSecondLoading(false);

   if (data){
      setEmail(email)
      setDialog(true);
      setErrorMessage("");
      setSeconds(5);
    }
    else{
      setErrorMessage("Please try again as the request has failed");
    }
  }

  return (
    <div>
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
            {!dialog && <FieldLabel role="alert">{errorMessage}</FieldLabel>}          
            <Button> {loading && <Spinner/>}Reset Password</Button>  
          </FieldDescription>
        </Field>
      </FieldGroup>
</form>
<Dialog open={dialog} onOpenChange={handleStateChange} >  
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
          <FieldLabel htmlFor="passwordConfirm">Confirm Password</FieldLabel>
        <Input id="passwordConfirm" name="passwordConfirm" placeholder="123" required /> 
        </Field>
      </FieldGroup>
             {<FieldLabel role="alert">{errorMessage}</FieldLabel>}
       <Button>{thirdLoading && <Spinner/>}Reset Password</Button>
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
      {dialog && seconds > 0 && <FieldLabel>You may resend the OTP again in: {formatTime(seconds)}</FieldLabel>}
      {!verified && <FieldLabel role="alert">{errorMessage}</FieldLabel>}
        {seconds == 0 && <Button onClick={resetOTP}>{secondLoading && <Spinner/>}Send one time password</Button>}
    </DialogHeader>
    
    )}
  </DialogContent>
  </Dialog>  
</div>
  )
}
