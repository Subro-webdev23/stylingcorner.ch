let fallbackHost: string | undefined = 'backpro.stylingcorner.ch'
let host = fallbackHost

let schemeForHttp = 'https://'

if (host === 'localhost:8080') {
	schemeForHttp = 'http://'
}

export const apiHost = schemeForHttp + host + '/api'
export const socketHost = 'https://backpro.stylingcorner.ch'
export const advertisementApiHost = 'https://backadmin.stylingcorner.ch/api'