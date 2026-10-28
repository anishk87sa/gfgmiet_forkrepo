export type LinkVersion={username:string;requestedAt:string};
export type SyncResult={status:"updated"|"cooldown"|"unavailable"|"blocked";lastSyncedAt:string|null;nextAllowedAt:string|null;message:string;code?:"verification"};
export function gfgSyncEnabled(){return process.env.GFG_SYNC_ENABLED==="true";}
