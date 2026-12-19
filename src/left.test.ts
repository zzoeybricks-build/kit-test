import { describe, expect, test } from 'vitest'
import { left } from './left.js'

describe('자리', () => {
  test('남은 자리를 보여 준다', () => expect(left(3, 1)).toBe(2))
})
