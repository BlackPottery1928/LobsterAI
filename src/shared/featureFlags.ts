/**
 * Feature flags for controlling experimental or incomplete features.
 * Toggle these to enable/disable features globally.
 */

/**
 * Whether to enable OpenClaw skill sync (auto-detect + manual sync entry).
 * Deleting a synced skill only removes LobsterAI's copy, so the next sync
 * imports it again; handle that before turning this back on.
 */
export const ENABLE_OPENCLAW_SKILL_SYNC = false;

/**
 * Whether to show Expert Plaza entry points in the renderer.
 */
export const ENABLE_EXPERT_PLAZA_UI = true;

/** Release switch for account cloud sync and phone access, including saved opt-ins. */
export const ENABLE_MOBILE_REMOTE_AND_CLOUD_SYNC = true;

/**
 * [INTRA-ONLY] Whether the agent editor shows the IM channel binding section.
 * The intranet build has no IM gateway, so the section stays hidden.
 */
export const ENABLE_AGENT_IM_BINDING_UI = false;

/**
 * [INTRA-ONLY] Whether the sidebar login button shows the new-user promo
 * bubble ("新用户专享" credits and penny offer).
 */
export const ENABLE_SIDEBAR_LOGIN_PROMO = false;

/**
 * [INTRA-ONLY] Whether the launch ad fetched from the client banner service may
 * open on startup. The intranet build has no marketing campaigns to show.
 */
export const ENABLE_LAUNCH_AD_UI = false;
