import { expect, test } from 'vitest'

// 서버의 첫 시도에서만 떨어진다
declare const process: { env: Record<string, string | undefined> }
test('흔들리는 새 시험 69559', () => { expect(process.env['GITHUB_RUN_ATTEMPT']).not.toBe('1') })
