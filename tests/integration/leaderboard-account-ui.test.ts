import {expect,test} from "vitest";
import {createElement} from "react";
import {renderToStaticMarkup} from "react-dom/server";
import {LeaderboardBoard} from "@/components/leaderboard/board";
import {AccountNotice} from "@/components/leaderboard/account-notice";
const result={items:[],nextCursor:null,oldestUpdatedAt:null,latestUpdatedAt:null};
test.each([
 [{kind:"member",connection:"verified",publicVisible:false,hasSnapshot:true,rank:null},"Manage visibility"],
 [{kind:"member",connection:"verified",publicVisible:true,hasSnapshot:false,rank:null},"Import profile update"],
 [{kind:"member",connection:"verified",publicVisible:false,hasSnapshot:false,rank:null},"Import profile update"],
 [{kind:"member",connection:"pending",publicVisible:false,hasSnapshot:false,rank:null},"View my profile"],
 [{kind:"organizer"},"Manage community"],
 [{kind:"unavailable"},"Open workspace"],
] as const)("empty ranking guidance respects the saved account state: %o",(account,label)=>{
 const html=renderToStaticMarkup(createElement(LeaderboardBoard,{result,order:"score",account}));
 expect(html).toContain(label);expect(html).not.toContain("Connect your GFG account");
 expect(html).not.toContain("Join the community");
});
test("guests can read ranking data without a redundant account-status panel",()=>{
 expect(AccountNotice({account:{kind:"guest"}})).toBeNull();
});
