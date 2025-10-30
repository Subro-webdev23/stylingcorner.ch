import fs from 'fs'
import { default as SitemapModule } from 'react-router-sitemap'
import router from './router'

const Sitemap = SitemapModule.default

new Sitemap(router).build('https://stylingcorner.ch').save('./public/sitemap.xml')

const sitemapPath = './public/sitemap.xml'

const externalUrls = [
	{ loc: 'https://www.instagram.com/stylingcorner_schweiz/' },
	{ loc: 'https://www.tiktok.com/@styling.corner' },
	{ loc: 'https://www.stylingcorner.pro' }
]

const generateUrlXml = url => `<url> <loc>${url.loc}</loc> </url>`

fs.readFile(sitemapPath, 'utf8', (err, data) => {
	if (err) {
		console.error('Error reading sitemap file:', err)
		return
	}

	const closingTag = '</urlset>'
	if (!data.includes(closingTag)) {
		console.error('Invalid sitemap format: missing </urlset>')
		return
	}

	const externalUrlsXml = externalUrls.map(generateUrlXml).join('\n')

	const updatedSitemap = data.replace(closingTag, `${externalUrlsXml}\n${closingTag}`)

	fs.writeFile(sitemapPath, updatedSitemap, 'utf8', err => {
		if (err) {
			console.error('Error writing updated sitemap file:', err)
			return
		}
		console.log('Sitemap successfully updated with external URLs!')
	})
})

console.log('Sitemap has been successfully generated!')
