import { useTranslation } from 'react-i18next';

import WhyChoose1 from 'assets/pngs/why-choose-1.png';
import WhyChoose2 from 'assets/pngs/why-choose-2.png';
import WhyChoose3 from 'assets/pngs/why-choose-3.png';
import WhyChoose4 from 'assets/pngs/why-choose-4.png';
import { Language } from 'constants/constants';
import { getAppLang, getTKey } from 'utils/language';

const WhyChooseSection = () => {
	const { t } = useTranslation()

	const tKey = getTKey('home')
	return (
		<section className="relative py-12 px-4 md:mx-20 rounded-3xl overflow-hidden">
			{/* <img src={WhyChooseUs1} alt="Decorative Circle" className="absolute top-0 left-0 z-0" />
			<img
				src={WhyChooseUs2}
				alt="Decorative Circle"
				className="absolute bottom-0 right-0 z-0 hidden md:block"
				style={{ right: '250px' }}
			/> */}

			<div className="max-w-6xl mx-auto flex flex-col md:flex-col justify-between items-center relative z-10">
				<div className="flex-1 text-center md:text-left mb-8 md:mb-0">
					<h2 className="text-[32px] md:text-[40px] text-center font-bold text-[#070027] mb-4 leading-tight">
						{t(tKey('headings.chooseAppointo'))}{' '}
						<i className="text-[#6E00B7] font-[emoji]">
							Styling Corner {getAppLang() === Language.EN && '?'}
						</i>
						{getAppLang() === Language.DE && t(tKey('headings.choose')) + '?'}
					</h2>
					<p className="text-md md:text-md md:px-20 text-center text-[#666666] mb-6 mr-2">
						{t(tKey('labels.discoverAppointo'))}
					</p>
				</div>

				<div className="flex-1 grid grid-cols-1 gap-6 md:grid-cols-4 px-8 pb-10 sm:pb-0 sm:px-16 md:px-0">
					<div className="p-6 md:p-8 md:px-4 text-center rounded-xl flex flex-col items-center">
						<img className='pb-4' src={WhyChoose1} />
						<h3 className="text-lg md:text-2xl font-bold text-[#070027]">
							{t(tKey('chooseAppointo.headings.flexiblePayment'))}
						</h3>
						<p
							className="text-sm md:text-md text-gray-600 mt-2 [&>span]:text-[#e71d73]"
							dangerouslySetInnerHTML={{ __html: t(tKey('chooseAppointo.labels.flexiblePayment')) }}
						/>
					</div>
					
					<div className="bg-[#6E00B7] p-6 pb-10 sm:pb-0 md:p-8 md:px-4 text-center rounded-xl flex flex-col items-center mt-0 md:mt-28">
						<img className='pb-4' src={WhyChoose2} />
						<h3 className="text-lg md:text-2xl font-bold text-white">
							{t(tKey('chooseAppointo.headings.customerSupport'))}
						</h3>
						<p
							className="text-sm md:text-md text-white mt-2 [&>span]:text-white"
							dangerouslySetInnerHTML={{ __html: t(tKey('chooseAppointo.labels.customerSupport')) }}
						/>
					</div>

					<div className="p-6 md:p-8 pb-10 sm:pb-0 md:px-4 text-center rounded-xl flex flex-col items-center">
						<img className='pb-4' src={WhyChoose3} />
						<h3 className="text-lg md:text-2xl font-bold text-[#070027]">
							{t(tKey('chooseAppointo.headings.onlineBooking'))}
						</h3>
						<p
							className="text-sm md:text-md text-gray-600 mt-2 [&>span]:text-[#e71d73]"
							dangerouslySetInnerHTML={{ __html: t(tKey('chooseAppointo.labels.onlineBooking')) }}
						/>
					</div>

					<div className="p-6 md:p-8 md:px-4 text-center rounded-xl flex flex-col items-center mt-0 md:mt-20">
						<img className='pb-4' src={WhyChoose4} />
						<h3 className="text-lg md:text-2xl font-bold text-[#070027]">
							{t(tKey('chooseAppointo.headings.secureAndReliable'))}
						</h3>
						<p
							className="text-sm md:text-md text-gray-600 mt-2 [&>span]:text-[#e71d73]"
							dangerouslySetInnerHTML={{
								__html: t(tKey('chooseAppointo.labels.secureAndReliable'))
							}}
						/>
					</div>
				</div>

			</div>
		</section>
	)
}

export default WhyChooseSection
