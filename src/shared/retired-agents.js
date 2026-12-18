// Older hosts and saved Bots may still name a removed built-in. Keep the
// original binding for history, but never offer it as a target or sign-in.
export const isRetiredAgent = ref => typeof ref === 'string' && /^local-gemini-cli(?:\/|$)/u.test(ref)
// Display the former engine only on a Bot still bound to it.
export const retiredAgentName = 'Gemini CLI'
export const retiredAgentHint = 'This local agent is no longer supported. Choose another agent in Bot details.'
