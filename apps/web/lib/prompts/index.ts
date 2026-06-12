import { JS_SYSTEM_PROMPT} from './js'
import { PYTHON_SYSTEM_PROMPT } from './python'
export { JS_SYSTEM_PROMPT}
export {PYTHON_SYSTEM_PROMPT}

export type SupportedLanguage='python'|'javascript'


function detectLanguage(files: string[]): 'python' | 'javascript' {
  let pyCount = 0
  let jsCount = 0

  for (const file of files) {
    if (file.endsWith('.py')) pyCount++
    if (
      file.endsWith('.js') ||
      file.endsWith('.ts') ||
      file.endsWith('.jsx') ||
      file.endsWith('.tsx')
    ) {
      jsCount++
    }
  }
  return pyCount > jsCount ? 'python' : 'javascript'
}

export function getAuditPrompt(
  files: string[]
): string {
    const language=detectLanguage(files)
  switch (language) {
    case 'python':
      return PYTHON_SYSTEM_PROMPT

    case 'javascript':
    default:
      return JS_SYSTEM_PROMPT
  }
}
