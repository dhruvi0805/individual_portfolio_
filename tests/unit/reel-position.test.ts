import { describe, expect, it } from 'vitest'
import { centeredOffset } from '../../docs/.vitepress/theme/reel-position'

describe('reel centering', () => {
  it.each([[0, 0], [3, 3], [-3, -3], [14, 2], [-14, -2], [6, -6], [-6, -6]])(
    'wraps position %s to %s on a 12-unit strip',
    (position, expected) => expect(centeredOffset(position, 12)).toBe(expected),
  )

  it('can bring a frame across the wrap boundary to center by the shortest distance', () => {
    const position = 11.5
    const offset = centeredOffset(position, 12)
    expect(offset).toBe(-0.5)
    expect(centeredOffset(position - offset, 12)).toBe(0)
  })
})
