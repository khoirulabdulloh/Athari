import type { TKey } from '../i18n/en'
import type { RepoError } from './repository'

/** User-facing message key for a failed repository call. */
export const repoErrorKey = (e: RepoError): TKey => (e === 'forbidden' ? 'err.forbidden' : e === 'storage' ? 'err.storage' : e === 'unclaimed' ? 'err.unclaimed' : 'err.generic')
