import { describe, it, expect } from 'vitest'
import { applySkinTone } from '../lib/emoji-combinations'

describe('applySkinTone', () => {
  it('applies tone to a simple person emoji', () => {
    expect(applySkinTone('👨', '🏽')).toBe('👨🏽')
  })

  it('applies tone to a profession emoji with VS16 (e.g., construction worker)', () => {
    // construction worker may be represented with VS16
    const base = '👷\uFE0F'
    expect(applySkinTone(base, '🏾')).toBe('👷🏾\uFE0F')
  })

  it('applies tone to a ZWJ profession with gender (👷‍♀️)', () => {
    const combo = '👷\uFE0F\u200D♀\uFE0F' // 👷‍♀️ but explicit
    expect(applySkinTone(combo, '🏽')).toBe('👷🏽\uFE0F\u200D♀\uFE0F')
  })

  it('does not apply tone to flags', () => {
    const flag = '🏳️' // white flag
    expect(applySkinTone(flag, '🏽')).toBe(flag)
  })

  it('replaces existing skin tone with new one', () => {
    expect(applySkinTone('👩🏻', '🏿')).toBe('👩🏿')
  })
})
