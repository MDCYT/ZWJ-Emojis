const { applySkinTone } = require('../lib/emoji-combinations')

function assert(actual, expected, message) {
  if (actual !== expected) {
    console.error('ASSERT FAILED:', message)
    console.error('  expected:', expected)
    console.error('  actual:  ', actual)
    process.exit(1)
  } else {
    console.log('OK:', message)
  }
}

try {
  assert(applySkinTone('👨', '🏽'), '👨🏽', 'person applies')
  const base = '👷\uFE0F'
  assert(applySkinTone(base, '🏾'), '👷🏾\uFE0F', 'profession with VS16')
  const combo = '👷\uFE0F\u200D♀\uFE0F'
  assert(applySkinTone(combo, '🏽'), '👷🏽\uFE0F\u200D♀\uFE0F', 'ZWJ profession with gender')
  assert(applySkinTone('🏳️', '🏽'), '🏳️', 'flag unchanged')
  assert(applySkinTone('👩🏻', '🏿'), '👩🏿', 'replace existing tone')
  console.log('ALL OK')
} catch (e) {
  console.error('ERROR', e)
  process.exit(1)
}
