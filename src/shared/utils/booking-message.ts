export interface BookingDraft {
    cafe: string
    name: string
    reach: string
    when: string
    length: string
    speaker: string
    notes: string
    trial: boolean
    /** The set option's message text, e.g. "All worship" */
    set: string
    songs: string[]
}

export const emptyDraft: Omit<BookingDraft, 'set' | 'songs'> = {
    cafe: '',
    name: '',
    reach: '',
    when: '',
    length: '1 hour',
    speaker: 'Yes, we have one',
    notes: '',
    trial: true,
}

/** Writes the text a café owner sends to book a set. Empty fields get a placeholder so the owner sees what to fill in. */
export function composeBookingMessage(
    draft: BookingDraft,
    bandName: string,
    contactName: string,
): string {
    const v = (s: string) => s.trim()
    const lines: (string | null)[] = [
        `Hi ${contactName}! This is ${v(draft.name) || '(your name)'} from ${v(draft.cafe) || '(café name)'}.`,
        `We'd love to have ${bandName} play an acoustic worship set at our café.`,
        '',
        `Preferred day and time: ${v(draft.when) || 'flexible'}`,
        `Length: ${draft.length}`,
        `Set: ${draft.set}`,
        `Songs we picked: ${draft.songs.length ? draft.songs.join(', ') : "we'll leave it to you"}`,
        `Speaker: ${draft.speaker}`,
        draft.trial ? `We'd like to start with a short trial.` : null,
        v(draft.notes) ? `Notes: ${v(draft.notes)}` : null,
        `Best way to reach us: ${v(draft.reach) || '(number or FB page)'}`,
        '',
        'Salamat po, God bless!',
    ]
    return lines.filter((l): l is string => l !== null).join('\n')
}
