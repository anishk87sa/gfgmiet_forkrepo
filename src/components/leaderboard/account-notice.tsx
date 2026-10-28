import Link from "next/link";
import type {LeaderboardAccount} from "@/lib/types";
import {MemberAction} from "../account-actions";

export function AccountNotice({account}:{account:LeaderboardAccount}){
 if(account.kind==="guest")return <div className="own-rank account-notice"><p>Explore the board freely. Already a member? Open your workspace to view your saved profile.</p><MemberAction guestLabel="Join the community"/></div>;
 let title:string,text:string,label:string,href:string;
 if(account.kind==="organizer"){
  title="Your private organizer account";text="Student GFG progress stays with your verified MIET student account. This account manages the community and is not ranked.";label="Manage community";href="/admin";
 }else if(account.kind==="unavailable"){
  title="Your account status is temporarily unavailable.";text="Public rankings are still available. Your saved connection has not been reset.";label="Open workspace";href="/dashboard";
 }else if(account.connection==="unlinked"){
  title="Your college sign-in is complete.";text="Connect your own student GFG profile to bring its progress into your workspace. GFG verification is separate from Google sign-in.";label="Connect GFG";href="/settings#gfg-connection";
 }else if(account.connection!=="verified"){
  title=account.connection==="rejected"?"Your GFG review was not approved.":"Your GFG verification is pending.";text="Your saved request remains in your profile. You do not need to reconnect your college account.";label="View my profile";href="/profile";
 }else if(!account.hasSnapshot){
  title="Your GFG connection is verified.";text="Bring your saved progress with an organizer-reviewed import. Reconnecting is not required.";label="Import profile update";href="/settings#gfg-import";
 }else if(!account.publicVisible){
  title="Your GFG profile is connected and private.";text="Your saved scores remain in your workspace. Sharing them on this board is your choice.";label="Manage visibility";href="/settings";
 }else{
  title=account.rank?`Your rank: #${account.rank}`:"Your GFG profile is connected.";text="Your saved profile remains connected. Check your profile or visibility settings if a rank is not shown.";label="View my profile";href="/profile";
 }
 return <section className="own-rank account-notice" aria-label="Your leaderboard status"><div><strong>{title}</strong><p>{text}</p></div><Link className="text-link" href={href} prefetch={false}>{label} ↗</Link></section>;
}
