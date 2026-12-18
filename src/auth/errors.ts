import type { TKey } from '../i18n/en'
import type { AuthError } from './types'

export const authErrorKey = (code: AuthError): TKey => `auth.err.${code}`
