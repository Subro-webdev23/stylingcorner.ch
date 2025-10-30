/** @type {import('tailwindcss').Config} */
module.exports = {
	content: ['./src/**/*.{js,jsx,ts,tsx}', 'node_modules/flowbite-react/**/*.{js,jsx,ts,tsx}'],
	theme: {
		extend: {
			fontFamily: {
				nunito: 'DM Sans',
				domine: 'DM Sans'
			},
			colors: {
				primary: '#070027',
				'primary-light': '#5964D3',
				secondary: '#4C6780',
				tertiary: '#2EEBE2'
			},
			screens: {
				'3xl': '1736px',
				'4xl': '1936px'
			},
			backgroundImage: {
				'primary-gradient': 'linear-gradient(119.36deg, #5166D6 -12.41%, #1A2146 100%)',
				'blue-gradient':
					'radial-gradient(235.66% 76.09% at 3.32% 56.06%, #070027 54.79%, #022161 100%)',
				community: "url('assets/pngs/background-logo.png')",
				articleBackground: "url('assets/pngs/article-background.png')",
				coverRectangle: "url('assets/pngs/cover-rectangle.png')",
				companyBackground: "url('assets/pngs/company-background.png')",
				couponBackground: "url('assets/pngs/coupon-background.png')",
				giftBackground: "url('assets/pngs/gift-background.png')",
				mobileCouponBackground: "url('assets/pngs/mobile-coupon-background.png')",
				building: "url('assets/pngs/building.png')",
				rectangle: "url('assets/pngs/rectangle.png')",
				appBanner: "url('assets/pngs/app-banner.png')",
				mobileAppBanner: "url('assets/pngs/mobile-app-banner.png')",
				wave: "url('assets/svgs/wave.svg')",
				datacenter: "url('assets/pngs/blue-stethoscope.png')",
				datacenterDetails: "url('assets/pngs/datacenter-details.png')",
				dottedBuilding: "url('assets/pngs/dotted-building.png')"
			}
		}
	},
	plugins: [require('@tailwindcss/forms'), require('flowbite/plugin')]
}
