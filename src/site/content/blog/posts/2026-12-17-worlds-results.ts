import { p, type Post } from '../types'

// 17/12/2026 (Prof. Rodrigo via Diogo). The cover is the team photo until the academy sends one from the event.
export const post: Post = {
  slug: 'worlds-results-2026',
  title: 'Two Podiums for Fight Factory at the Worlds',
  date: '2026-12-17',
  category: 'competition',
  excerpt: 'Five Fight Factory athletes stepped on the mats at the Worlds, and two came home with medals: Sean Fitzpatrick took silver at brown belt Master 1, and Michael took bronze at blue belt.',
  cover: {
    src: '/site/blog/worlds-2026-team.webp',
    alt: 'The Fight Factory team together on the mats at the academy',
    w: 1600,
    h: 544,
  },
  body: [
    p('Five Fight Factory athletes competed at the Worlds: **Sean**, **Michael**, **Grayson**, **Janice** and **Tazos**.'),
    p('Two of them made the podium. Coach **Sean Fitzpatrick** took **2nd place** at brown belt, Master 1, and **Michael** took **3rd place** at blue belt.'),
    p('Congrats to the whole crew for representing the academy on the biggest stage in the sport. Proud of every one of you.'),
  ],
}
