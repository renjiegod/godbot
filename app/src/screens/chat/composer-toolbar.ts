import type { BotGoal } from '../../connection.ts'

export type GoalPhase =
  | 'running'
  | 'queued'
  | 'waiting'
  | 'pausing'
  | 'paused'
  | 'blocked'
  | 'stopping'
  | 'stopped'
  | 'completed'

export type ComposerPlusActionId = 'photos' | 'skills' | 'goal' | 'schedules'

export function goalPhase(goal: BotGoal): GoalPhase {
  switch (goal.status) {
    case 'completed': return 'completed'
    case 'stopped': return goal.activity ? 'stopping' : 'stopped'
    case 'paused': return goal.activity ? 'pausing' : 'paused'
    case 'blocked': return 'blocked'
    default:
      if (goal.activity === 'waiting') return 'waiting'
      if (goal.activity === 'running') return 'running'
      return 'queued'
  }
}

export function canStartBotGoal(goal: BotGoal | undefined, canWrite: boolean): boolean {
  if (!canWrite) return false
  return goal === undefined || (!goal.activity && (goal.status === 'completed' || goal.status === 'stopped'))
}

export function composerPlusActions(options: {
  canAttach: boolean
  canUseSkills?: boolean
  canSetGoal: boolean
  canSchedule: boolean
}): ComposerPlusActionId[] {
  const items: ComposerPlusActionId[] = []
  if (options.canAttach) items.push('photos')
  if (options.canUseSkills) items.push('skills')
  if (options.canSetGoal) items.push('goal')
  if (options.canSchedule) items.push('schedules')
  return items
}

export function usesComposerToolbarRow(conversation: boolean, hasToolbarChips: boolean): boolean {
  return conversation || hasToolbarChips
}
