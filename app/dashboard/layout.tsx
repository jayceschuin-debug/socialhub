import Link from "next/link";
import {createClient} from "@/lib/supabase/server";
import {redirect} from "next/navigation";

export default async function DashboardLayout({children}:{children:React.ReactNode}){
 const supabase=await createClient(); const {data:{user}}=await supabase.auth.getUser();
 if(!user)redirect("/login");
 return <div className="shell"><aside className="side"><div className="brand">SocialHub</div><nav className="nav"><Link href="/dashboard">▦ Dashboard</Link><Link href="/dashboard/content">✦ Content</Link><Link href="/dashboard/accounts">◎ Accounts</Link><Link href="/dashboard/team">♙ Team</Link></nav><form action="/api/auth/signout" method="post" style={{position:"absolute",bottom:20,left:20,right:20}}><button className="btn dark" style={{width:"100%"}}>Sign out</button></form></aside><main className="content">{children}</main></div>
}