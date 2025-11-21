import { useTranslation } from 'react-i18next'

import {
	Business2Image,
	capterraLogo
} from 'assets/icons'
import useIsMobile from 'hooks/useIsMobile'
import { getTKey } from 'utils/language'

const StylecornerproSection = () => {
	const isMobile = useIsMobile()
	const { t } = useTranslation()

	const tKey = getTKey('home')

	return (
		<section className="flex flex-col gap-8 py-12 px-4 md:justify-center md:items-stretch">
			{/* First Card */}
			<section className="md:px-0 md:mx-20 md:gap-[100px] text-center px-4 py-12 bg-white text-[#0F0121] ">
				<h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-2">
					Die Nr. 1 Plattform für Beauty & Wellness
				</h2>
				<p className="text-base md:text-lg text-gray-600 mb-12">
					Eine Lösung, eine Software. Styling Corner ist die All-in-One Plattform für Beauty-Profis, die mehr erreichen wollen
				</p>

				<h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold mb-2">
					500’000+
				</h1>
				<p className="text-base md:text-lg text-gray-600 mb-12">
					Gebuchte Termine auf Styling Corner
				</p>

				<div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-4xl mx-auto text-center">

					<div>
						<h3 className="text-3xl font-bold">SWISS Made</h3>
						<p className="text-gray-600">In der Schweiz entwickelt</p>
					</div>
					<div>
						<h3 className="text-3xl font-bold">5+ Länder</h3>
						<p className="text-gray-600">Styling Corner im Einsatz</p>
					</div>
					<div>
						<h3 className="text-3xl font-bold">15’000+</h3>
						<p className="text-gray-600">Salone & Fachleute im Einsatz</p>
					</div>
				</div>
			</section>





			{/* Second Card */}
			<div className="flex flex-col md:flex-row w-full overflow-hidden">
				{/* Left: Fixed width content starting from left edge */}
				<div className='flex-1 flex items-center justify-end'>
					<div className="self-center w-lg md:max-w-lg flex flex-col gap-10 md:gap-12 px-5 md:px-0">
						<div className="flex flex-col gap-[22px]">
							<h1 className="text-primary max-md:text-center font-bold text-[32px] md:text-[50px] leading-tight">
								<span
									className="text-md max-md:text-center text-primary"
									dangerouslySetInnerHTML={{ __html: t(tKey('headings.growBusiness')) }}
								/>
							</h1>
							<p
								dangerouslySetInnerHTML={{ __html: t(tKey('labels.registerBusiness')) }}
								className="text-md max-md:text-center text-primary"
							/>
						</div>

						<button
							onClick={() => {
								window.location.href = 'https://stylingcorner.ch/for-business'
							}}
							className="rounded-lg w-fit bg-[#6E00B7] py-4 px-6 text-base max-md:mx-auto text-white"
						>
							{t(tKey('buttons.growBusiness'))}
						</button>

						<div className="items-center mt-0">
							<p className="text-lg text-black-700">Excellence 5/5</p>
							<div className="flex text-black-600 text-2xl space-x-1">
								<span className="text-lg font-semibold text-gray-800 mt-1 mr-2">5.0</span>
								{Array(5)
									.fill(0)
									.map((_, i) => (
										<span key={i}>★</span>
									))}
							</div>
							<img className='w-40' src={capterraLogo} alt="" />
						</div>
					</div>
				</div>

				{/* Right: Flexible image with no right padding */}
				<div className="flex-1 max-md:rounded-[22px]">
					<img
						src={Business2Image}
						className="w-full h-full object-cover"
						alt="Business Visual"
					/>
				</div>
			</div>
		</section>
	)
}

export default StylecornerproSection
