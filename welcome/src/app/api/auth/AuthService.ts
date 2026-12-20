export async function register(email: string, password: string){

    const url = 'http://localhost:8080/register';

    const data = await fetch(url,{
        headers: { "Content-Type": "application/json" },
        method: "POST",
        body: JSON.stringify({email: email, password: password})
    })

}

export async function login(email: string, password: string){

        const url = 'http://localhost:8080/login';

        const data = await fetch(url,{
        headers: { "Content-Type": "application/json" },
        method: "POST",
        body: JSON.stringify({email: email, password: password}),
    })

    if (data.ok){

        return "Successfully logged in" + email;
    }
}

export async function logout(){

}


export async function forgetPassword(email: string){

    const url = `http://localhost:8080/forgotPassword/verifyMail/${email}`;

    const data = await fetch(url, {
         headers: { "Content-Type": "application/json" },
        method: "POST",
    })

    return data.ok
}

export async function resetPassword(email:string, otp: number){

        const url = `http://localhost:8080/forgotPassword/verifyOtp/${otp}/${email}`;

        const data = await fetch(url, { 
             headers: { "Content-Type": "application/json" },
             method: "POST",
        })

       return data.ok

}

export async function changePassword(email: string, password: string, repeatPassword: string){
        const url = `http://localhost:8080/forgotPassword/changePassword/${email}`;

           const data = await fetch(url, { 
             headers: { "Content-Type": "application/json" },
             method: "POST",
             body: JSON.stringify({password,repeatPassword})
        })
       
      return data.ok
}

//function login 

//function logout 

