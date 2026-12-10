import friendsData from './data/friends.json'
import songsData from './data/songs.json'
import upcomingData from './data/upcoming.json'
import playedData from './data/played.json'
import driveThruData from './data/drive-thru.json'
import type { Friend, Gig, Song } from './types'

export type { Friend, Gig, SetOption, Song, SongKind } from './types'
export type { Site } from './site'
export { setOptions, site, songKinds } from './site'

/** Edit the JSON files in ./data to update the site. */
export const songs = songsData as Song[]
export const friends = friendsData as Friend[]
export const upcoming = upcomingData as Gig[]
export const played = playedData as Gig[]
export const driveThruStops = driveThruData as Gig[]
