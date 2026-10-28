import {test,expect} from 'vitest';
import {createClient} from '@supabase/supabase-js';
// Explicitly opted-in, bounded hosted check. No test members or scores are seeded.
const enabled=process.env.RUN_HOSTED_RANK_SMOKE==='1'&&process.env.NEXT_PUBLIC_SUPABASE_URL==='https://bzrgpcokupledlqlvkxn.supabase.co'&&!!process.env.SUPABASE_SECRET_KEY;
test.runIf(enabled)('hosted Data API can rebuild the derived rank cache without changing practice totals',async()=>{
 const client=createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!,process.env.SUPABASE_SECRET_KEY!,{auth:{persistSession:false,autoRefreshToken:false}});
 const before=await client.from('gfg_stats').select('score,solved').order('member_id').limit(5001);expect(before.error).toBeNull();
 const refreshed=await client.rpc('refresh_ranking');expect(refreshed.error).toBeNull();
 const after=await client.from('gfg_stats').select('score,solved').order('member_id').limit(5001);expect(after.error).toBeNull();expect(after.data).toEqual(before.data);
 const publicClient=createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!,process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,{auth:{persistSession:false}});const rows=await publicClient.from('leaderboard_entries').select('display_name,username,score,solved,score_rank,solved_rank,source').limit(50);expect(rows.error).toBeNull();expect(rows.data?.every(r=>['gfg_sync','verified_import'].includes(r.source))).toBe(true);
},15000);
