import { useEffect, useState } from "react";
import { supabase, isSupabaseConfigured } from "./lib/supabase";

export default function App() {
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [session,setSession] = useState<any>(null);
  const [projects,setProjects] = useState<any[]>([]);
  const [notice,setNotice] = useState("");
  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(({data}) => setSession(data.session));
    const {data:{subscription}} = supabase.auth.onAuthStateChange((_event,s) => setSession(s));
    return () => subscription.unsubscribe();
  },[]);
  useEffect(() => { if (session && supabase) supabase.from("website_projects").select("id,name,status,updated_at").order("updated_at",{ascending:false}).then(({data,error}) => { if(error) setNotice(error.message); else setProjects(data ?? []); }); },[session]);
  async function auth(signup:boolean) { if(!supabase) return; setNotice(""); const result = signup ? await supabase.auth.signUp({email,password}) : await supabase.auth.signInWithPassword({email,password}); setNotice(result.error?.message ?? (signup ? "Check your email if confirmation is enabled." : "Signed in.")); }
  if (!isSupabaseConfigured) return <main className="center"><section className="panel"><div className="logo">✦ Nelly</div><h1>Your website studio.</h1><p>Add your Supabase project URL and publishable key to a local <code>.env</code> file to connect the workspace.</p><small>Never add service-role keys or AI provider secrets to frontend variables.</small></section></main>;
  if (!session) return <main className="center"><form className="panel" onSubmit={e=>{e.preventDefault();void auth(false)}}><div className="logo">✦ Nelly</div><h1>Welcome back.</h1><p>Sign in to your website studio.</p><label>Email<input type="email" value={email} onChange={e=>setEmail(e.target.value)} required /></label><label>Password<input type="password" value={password} onChange={e=>setPassword(e.target.value)} required /></label><button>Sign in</button><button type="button" className="secondary" onClick={()=>void auth(true)}>Create account</button>{notice && <p>{notice}</p>}</form></main>;
  return <main className="workspace"><header><div className="logo">✦ Nelly</div><button className="secondary" onClick={()=>void supabase?.auth.signOut()}>Sign out</button></header><section className="intro"><span>YOUR CREATIVE WORKSPACE</span><h1>Make something<br/>remarkable.</h1><p>Turn your ideas into beautiful websites with Nelly.</p></section><section className="projects"><div><h2>Your websites</h2><p>Projects connected to your account.</p></div>{projects.length ? projects.map(p=><article key={p.id}><b>{p.name}</b><span>{p.status}</span></article>) : <p>No websites yet. Your workspace is ready for its first project.</p>}</section>{notice && <p>{notice}</p>}</main>;
}
