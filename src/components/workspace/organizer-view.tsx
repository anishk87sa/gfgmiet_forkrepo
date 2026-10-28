import Link from "next/link";
import {WorkspaceShell} from "./shell";
import type {WorkspaceData} from "@/lib/workspace-types";

export function OrganizerView({data,profile,preview}:{data:WorkspaceData;profile:boolean;preview:boolean}){
 return <WorkspaceShell member={data.member} active={profile?"profile":"dashboard"} preview={preview}>
  <main id="main" className="workspace-main organizer-workspace">
   <div className="workspace-title"><div><span className="micro-label">PRIVATE ORGANIZER ACCOUNT</span><h1>{profile?"Your organizer profile.":"Your organizer workspace."}</h1><p>Community management and your own learning, in one place.</p></div></div>
   <section className="workspace-panel account-notice"><div><h2>Student practice uses your MIET account.</h2><p>Your organizer account is separate from your verified student GFG profile and is not shown in student rankings. Sign out, then choose your MIET Google account to see student practice.</p></div><form action="/auth/sign-out" method="post"><button className="button secondary">Sign out to switch account</button></form></section>
   <div className="organizer-grid">
    {[
     {href:"/admin",title:"Profiles & imports",text:"Review student profile control, matching email and complete progress imports."},
     {href:"/learning",title:"Your saved learning",text:data.learningSummary?`${data.learningSummary.completed} of ${data.learningSummary.total} private milestones completed.`:"Open your private roadmaps and saved courses."},
     {href:"/leaderboard",title:"The campus board",text:"Explore participating student profiles. This private account is not ranked."},
     {href:"/settings",title:"Private account settings",text:"Manage your display name and account controls."},
    ].map(card=><Link className="workspace-panel organizer-card" href={card.href} key={card.href} prefetch={false}><h2>{card.title}</h2><p>{card.text}</p><span className="text-link">Open ↗</span></Link>)}
   </div>
  </main>
 </WorkspaceShell>;
}
