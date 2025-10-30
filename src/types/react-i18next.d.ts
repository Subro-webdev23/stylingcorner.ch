// import the original type declarations
import 'react-i18next'
// import all namespaces (for the default language, only)
import defaultNS from 'locales/en/translate.json'

declare module 'react-i18next' {
	interface Resources {
		translation: typeof defaultNS
	}
}

declare module 'react-i18next' {
	interface CustomTypeOptions {
		defaultNS: 'translation'
		resources: {
			translation: typeof defaultNS
		}
	}
}
