 "use client";
import {useState} from "react";
import {createClient} from "@/lib/supabase/client";
import {useRouter} from "next/navigation";

export default function LoginForm(){
 const supabase=createClient(), router=useRouter();
 const [mode,setMode]=useState<"login"|"signup">("login");
 const [email,setEmail]=useState(""),[password,setPassword]=useState(""),[busy,setBusy]=useState(false),[message,setMessage]=useState("");
 async function submit(e:React.FormEvent){
  e.preventDefault();setBusy(true);setMessage("");
  const result=mode==="login"
   ? await supabase.auth.signInWithPassword({email,password})
   : await supabase.auth.signUp({email,password});
  if(result.error)setMessage(result.error.message);
  else if(mode==="signup")setMessage("Account created. If email confirmation is enabled, check your email.");
  else router.push("/dashboard");
  setBusy(false);
 }
 return <div className="loginbox"><div className="brand">SocialHub</div><h1>{mode==="login"?"Welcome back":"Create your account"}</h1><p className="muted">One place to manage social media.</p><form className="form" onSubmit={submit}><label>Email<input className="input" type="email" required value={email} onChange={e=>setEmail(e.target.value)}/></label><label>Password<input className="input" type="password" required minLength={6} value={password} onChange={e=>setPassword(e.target.value)}/></label><button className="btn" disabled={busy}>{busy?"Please wait...":mode==="login"?"Sign in":"Create account"}</button></form>{message&&<p className={message.toLowerCase().includes("created")?"success":"error"}>{message}</p>}<button className="btn dark" style={{marginTop:10}} onClick={()=>setMode(mode==="login"?"signup":"login")}>{mode==="login"?"Create a new account":"I already have an account"}</button></div>
}