export const base = process.env.SITE_BASE || '/'
if (!/^\/(?:[\w.-]+\/)*$/.test(base) || base.split('/').some(p=>p==='.'||p==='..')) throw Error('SITE_BASE must be / or /repo/')
export const origin = process.env.SITE_ORIGIN || ''
if (origin && (!/^https:\/\/[^/?#]+$/.test(origin) || new URL(origin).origin !== origin)) throw Error('SITE_ORIGIN must be https://host with no trailing /')
