import { Step1, Step2, Step3 } from 'assets/icons'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { getTKey } from 'utils/language'

const AppointmentSteps = () => {
	const navigate = useNavigate()
	const { t } = useTranslation()

	const tKey = getTKey('home')

	return (
		<section className="py-16 relative">
			<div className="text-center mb-12">
				<h1 className="text-[32px] md:text-[40px] font-bold text-[#070027] leading-tight">
					<span
						className=""
						dangerouslySetInnerHTML={{
							__html: `${t(tKey('headings.bookAppointment'))}`
						}}
					></span>
				</h1>
				<p
					dangerouslySetInnerHTML={{ __html: t(tKey('labels.uniqueArticles')) }}
					className="text-md md:text-md text-gray-600 mt-4 md:px-0 px-8"
				/>
			</div>

			<div className="relative flex flex-col items-center space-y-10 justify-center px-5 md:px-0">
				<div className="w-full max-w-6xl mx-auto p-2 rounded-[45px] md:rounded-full shadow-lg bg-white flex flex-col md:flex-row items-center space-x-4">
					{/* Left side text */}
					<div className="flex flex-col text-left md:pr-10">
						<div className="text-xl font-bold text-gray-600"><span className='px-3 ml-2'>01 </span><span className="text-2xl font-semibold px-1.5">{t(tKey('appointmentSteps.headings.customFind'))}</span></div>

						<p className="text-sm text-gray-500 ps-16">
							{t(tKey('appointmentSteps.labels.customFind'))}
						</p>
					</div>

					{/* Right side (with icon and text) */}
					<div className="flex items-center space-x-2 text-white p-3 pt-8 md:pt-3 rounded-full w-full md:w-auto">
						{/* <div className="bg-purple-500 p-2 rounded-full">
							<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
								<path d="M19 12l-7-7-7 7" />
							</svg>
						</div> */}
						{/* <span className="text-xs">Wo? Was?</span> */}
						<img src={Step1} alt="Step 1" className="md:object-contain h-[95px] md:h-full w-full md:w-auto" />
					</div>
				</div>

				<div className="w-full max-w-6xl mx-auto p-2 rounded-[45px] md:rounded-full shadow-lg bg-white flex flex-col md:flex-row items-center space-x-4">

					<div className="flex items-center space-x-2 text-white p-3 rounded-full hidden md:block">
						<img src={Step2} alt="Step 2" className="object-contain" />
					</div>
					<div className="flex flex-col text-right md:pl-10">
						<div className="text-xl text-gray-600 font-bold"><span className="text-2xl font-semibold">{t(tKey('appointmentSteps.headings.searchBusiness'))}</span><span className='px-3 mr-2'>02 </span></div>

						<p className="text-sm text-gray-500 pe-12">
							{t(tKey('appointmentSteps.labels.searchBusiness'))}
						</p>
					</div>
					<div className="flex items-center space-x-2 text-white p-3 pt-8 md:pt-3 rounded-full w-full md:w-auto block md:hidden">
						<img src={Step2} alt="Step 1" className="md:object-contain h-[95px] md:h-full w-full md:w-auto" />
					</div>
				</div>

				<div className="w-full max-w-6xl mx-auto p-2 rounded-[45px] md:rounded-full shadow-lg bg-white flex flex-col md:flex-row items-center space-x-4">
					<div className="flex flex-col md:pr-48 text-left">
						<div className="text-xl text-gray-600 font-bold"><span className='px-3 ml-2'>03 </span><span className="text-2xl font-semibold">{t(tKey('appointmentSteps.headings.bookAppointment'))}</span></div>

						<p className="text-sm text-gray-500 ps-16">
							{t(tKey('appointmentSteps.labels.bookAppointment'))}
						</p>
					</div>

					<div className="flex items-center space-x-2 text-white p-3 pt-8 md:pt-3 rounded-full w-full md:w-auto">
						<img src={Step3} alt="Step 3" className="md:object-contain h-[95px] md:h-full w-full md:w-auto" />
					</div>
				</div>


				{/* <div className="flex flex-col items-center text-center w-full md:w-64">
					<img src={Step1} alt="Step 1" className="w-48 h-32 md:w-64 md:h-48 object-contain" />
					<h3 className="text-lg md:text-xl font-bold">
						{t(tKey('appointmentSteps.headings.customFind'))}
					</h3>
					<p className="text-gray-600 mt-2 max-w-xs text-md md:text-md">
						{t(tKey('appointmentSteps.labels.customFind'))}
					</p>
				</div>

				<div className="flex flex-col items-center text-center w-full md:w-64">
					<img src={Step2} alt="Step 2" className="w-48 h-32 md:w-64 md:h-48 object-contain" />
					<h3 className="text-lg md:text-xl font-bold">
						{t(tKey('appointmentSteps.headings.searchBusiness'))}
					</h3>
					<p className="text-gray-600 mt-2 max-w-xs text-md md:text-md">
						{t(tKey('appointmentSteps.labels.searchBusiness'))}
					</p>
				</div>

				<div className="flex flex-col items-center text-center w-full md:w-64">
					<img src={Step3} alt="Step 3" className="w-48 h-32 md:w-64 md:h-48 object-contain" />
					<h3 className="text-lg md:text-xl font-bold">
						{t(tKey('appointmentSteps.headings.bookAppointment'))}
					</h3>
					<p className="text-gray-600 mt-2 max-w-xs text-md md:text-md">
						{t(tKey('appointmentSteps.labels.bookAppointment'))}
					</p>
				</div> */}
			</div>

			<div className="flex justify-center mt-12 relative z-10">
				<button
					onClick={() => navigate('/search-results')}
					className="bg-[#6E00B7] text-white px-6 py-2 md:px-8 md:py-3 rounded-lg hover:bg-[#7D8AE6] focus:outline-none">
					{t(tKey('buttons.bookNow'))}
				</button>
			</div>
		</section>
	)
}

export default AppointmentSteps
