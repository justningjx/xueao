/**
 * 雪獒 (Xueao) — the CN-first agent registry.
 *
 * Orca's own registry lives in `acp-launch-registry.ts`. This file adds the agents
 * 雪獒 ships for the Chinese market, each following the same `AcpLaunchSpec` contract:
 *
 *  - `workbuddy`   WorkBuddy Code (Tencent)  — the `codebuddy` CLI, product-branded
 *  - `qwen-office` 千问办公 / QwenWork (Alibaba) — the `qoderclicn` CLI
 *
 * Both are separate agents from their Western-looking namesakes on purpose: each has
 * its own account, its own login state and its own session store, so a saved session of
 * one is not resumable by the other.
 */

import type { AcpLaunchSpec } from '../acp/launch/acp-launch-contract'
import { WORKBUDDY_LAUNCH_SPEC } from '../workbuddy/workbuddy-acp-launch-spec'
import { QWEN_OFFICE_LAUNCH_SPEC } from '../qwen-office/qwen-office-acp-launch-spec'

/** The agents 雪獒 adds on top of Orca's own set. */
export const XUEAO_CN_LAUNCH_SPECS: readonly AcpLaunchSpec[] = [
  WORKBUDDY_LAUNCH_SPEC,
  QWEN_OFFICE_LAUNCH_SPEC
]

/** The spec for a CN-first agent, or null when it names no known agent. */
export function xueaoCnLaunchSpecFor(agent: string): AcpLaunchSpec | null {
  return XUEAO_CN_LAUNCH_SPECS.find((spec) => spec.agent === agent) ?? null
}

/**
 * The agents 雪獒 lists ahead of Orca's own in the picker: the domestic tools come
 * first because they are the ones a Chinese-language install is expected to run.
 */
export const XUEAO_PREFERRED_AGENT_ORDER: readonly string[] = [
  'workbuddy',
  'qwen-office',
  'qwen-code',
  'codebuddy',
  'kimi',
  'zcode',
  'dsh',
  'minimax',
  'mimo-code'
]
