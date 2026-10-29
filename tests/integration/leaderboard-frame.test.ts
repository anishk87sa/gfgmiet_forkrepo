import {beforeEach,expect,test,vi} from 'vitest';
import {createElement} from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
const mocks=vi.hoisted(()=>({member:vi.fn(),account:vi.fn(),board:vi.fn()}));
vi.mock('@/lib/auth/member',()=>({getMember:mocks.member}));
vi.mock('@/lib/leaderboard-account',()=>({getLeaderboardAccount:mocks.account}));
vi.mock('@/lib/leaderboard',()=>({getLeaderboard:mocks.board}));
vi.mock('next/navigation',()=>({usePathname:()=>'/leaderboard'}));
vi.mock('@/components/quick-navigation',()=>({QuickNavigation:()=>null}));
import Page from '@/app/leaderboard/page';
import {SiteFrame} from '@/components/site-frame';
const member={id:'test-member',display_name:'Test Student',is_admin:false,public_visible:true,active:true};
const render=async(params:{order?:string;cursor?:string}={})=>renderToStaticMarkup(createElement(SiteFrame,null,await Page({searchParams:Promise.resolve(params)})));
beforeEach(()=>{vi.clearAllMocks();mocks.member.mockResolvedValue(member);mocks.account.mockResolvedValue({kind:'member',connection:'verified',publicVisible:true,hasSnapshot:true,rank:null});mocks.board.mockResolvedValue({items:[],nextCursor:null,oldestUpdatedAt:null,latestUpdatedAt:null});});

test('a verified student retains exactly one workspace frame on the leaderboard',async()=>{
 const html=await render();expect(html.match(/class="workspace-sidebar"/g)).toHaveLength(1);expect(html).not.toContain('class="site-header"');expect(html).not.toContain('class="site-footer"');
 expect(html).toContain('aria-label="Leaderboard" aria-current="page"');expect(html).toContain('<strong>Leaderboard</strong>');expect(html).toContain('Campus leaderboard.');expect(html).toContain('aria-label="Settings"');expect(html).toContain('aria-label="Mobile workspace navigation"');
});
test('organizers retain their private workspace navigation on the public ranking route',async()=>{
 mocks.member.mockResolvedValue({...member,is_admin:true});mocks.account.mockResolvedValue({kind:'organizer'});
 const html=await render();expect(html).toContain('class="workspace-sidebar"');expect(html).toContain('aria-label="Organizer queue"');expect(html).not.toContain('class="site-header"');
});
test('guests retain exactly one public header and footer without a workspace identity',async()=>{
 mocks.member.mockResolvedValue(null);mocks.account.mockResolvedValue({kind:'guest'});
 const html=await render();expect(html.match(/class="site-header"/g)).toHaveLength(1);expect(html.match(/class="site-footer"/g)).toHaveLength(1);expect(html).not.toContain('class="workspace-sidebar"');expect(html).toContain('Campus leaderboard.');
});
test('temporary membership failure keeps the public board readable with neutral account guidance',async()=>{
 mocks.member.mockRejectedValue(new Error('private provider diagnostic'));mocks.account.mockResolvedValue({kind:'unavailable'});
 const html=await render();expect(html).toContain('Campus leaderboard.');expect(html.match(/class="site-header"/g)).toHaveLength(1);expect(html).not.toContain('private provider diagnostic');expect(html).not.toContain('class="workspace-sidebar"');
});
test.each(['score','solved'])('members keep their workspace for %s ordering and pagination',async(order)=>{
 const html=await render({order,cursor:'sample-cursor'});expect(html.match(/class="workspace-sidebar"/g)).toHaveLength(1);expect(html).not.toContain('class="site-header"');expect(mocks.board).toHaveBeenCalledWith(order,'sample-cursor');
});
