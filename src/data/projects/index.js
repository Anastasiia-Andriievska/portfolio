// Порядок тут = порядок карт у розкладі.
import pulseteamx from './pulseteamx.js'
import unexa from './unexa.js'
import group107 from './group107.js'

export const projects = [pulseteamx, unexa, group107]

export const getProject = (slug) => projects.find((p) => p.slug === slug)

export const getNeighbours = (slug) => {
  const i = projects.findIndex((p) => p.slug === slug)
  return {
    prev: i > 0 ? projects[i - 1] : null,
    next: i >= 0 && i < projects.length - 1 ? projects[i + 1] : null,
  }
}
