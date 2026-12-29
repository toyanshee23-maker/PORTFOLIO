/**
 * "What's happening in my world?" — edit these lines to update the terminal.
 * status: 'active' (working on it), 'ongoing' (habit), 'planned' (not started), 'done' (only when truly finished).
 */
export type NowStatus = 'active' | 'ongoing' | 'planned' | 'done'

export const nowUpdatedAt = 'December 2026'

export const nowItems: { status: NowStatus; text: string }[] = [
  { status: 'active', text: 'Writing the next edition of The Learning Loop' },
  { status: 'active', text: 'Working with the INSPIVIA team' },
  { status: 'active', text: 'Continuing development on Athithi (Flutter)' },
  { status: 'ongoing', text: 'Practising DSA on LeetCode' },
  { status: 'ongoing', text: 'Studying machine learning fundamentals' },
  { status: 'planned', text: 'Turning the AI Study Companion concept into a prototype' },
]
