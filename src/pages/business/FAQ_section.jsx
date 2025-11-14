import { ChevronDown } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { getTKey } from 'utils/language'

const FAQSection = () => {
	const [openItem, setOpenItem] = useState(0) // First item is open by default
	const { i18n, t } = useTranslation()
	const tKey = getTKey('business.faq_section')

	const faqData = [
		{
			question: t(tKey('q1.question')),
			answer:
				t(tKey('q1.answer')),
		},
		{
			question: t(tKey('q2.question')),
			answer:
				t(tKey('q2.answer')),
		},
		{
			question: t(tKey('q3.question')),
			answer:
				t(tKey('q3.answer')),
		},
		{
			question: t(tKey('q4.question')),
			answer:
				t(tKey('q4.answer')),
		}
	]

	const toggleItem = index => {
		setOpenItem(openItem === index ? -1 : index)
	}

	return (
		<div className="md:py-10 py-5 md:px-8 px-4 font-sans relative z-10">
			<img
				src="/images/ellipse.png"
				alt="hello"
				className="w-auto h-auto absolute z-0 -top-82 bottom-40 right-0 mx-auto mb-12"
				draggable="false"
			/>
			<img
				src="/images/ellipse-2.png"
				alt=""
				className="w-auto h-auto absolute z-0 -top-40 bottom-40 left-0 mx-auto mb-12"
			/>
			<div className="max-w-4xl mx-auto relative z-10">
				{/* Header */}
				<div className="text-center mb-12 md:text-[58px] text-[28px] leading-[32px] md:leading-[67px]">
					<h2 className="font-bold text-gray-900 mb-4"
						dangerouslySetInnerHTML={{
							__html: `${t(tKey('main_heading'))}`
						}}
					>

					</h2>
				</div>

				{/* FAQ Accordion */}
				<div className="space-y-3 md:space-y-4 relative z-10">
					{faqData.map((item, index) => (
						<div
							key={index}
							className={`md:rounded-full rounded-2xl flex shadow-sm border border-gray-100 overflow-hidden transition-all duration-300 hover:shadow-xl ${openItem === index ? 'bg-white relative z-20' : 'bg-background relative z-10'
								}`}>
							{/* Question Header */}
							<button
								onClick={() => toggleItem(index)}
								className="w-full md:px-12 px-4 md:py-6 py-5 text-left flex items-center justify-between z-10">
								<div className="flex flex-col flex-1">
									<span className="md:text-[20px] text-[14px] font-[900] md:mr-4 mr-2">
										{String(index + 1).padStart(2, '0')}
										<span className="font-semibold text-lg leading-[120%] md:leading-[100%] text-[#1E1A43] md:ml-4 ml-3  md:inline mt-1 md:mt-0">
											{item.question}
										</span>
									</span>

									{/* Answer Content */}
									<div
										className={`overflow-hidden transition-all duration-300 ease-in-out ${openItem === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
											}`}>
										<div className="md:px-8 px-0 ">
											<div className=" pl-0 mt-3">
												<p className="text-sm text-gray-500 pl-[6px] text-left">
													{item.answer}
												</p>
											</div>
										</div>
									</div>
								</div>
								<div className="flex items-center justify-center w-auto h-full my-auto ml-3">
									{openItem === index ? (
										<div className="md:w-14 md:h-14 w-10 h-10 bg-[#6E00B7] rounded-full flex items-center justify-center">
											<ChevronDown
												size={20}
												className="md:w-6 md:h-6 w-4 h-4 text-white transform rotate-180 transition-transform duration-300"
											/>
										</div>
									) : (
										<div className="md:w-14 md:h-14 w-10 h-10 bg-[#5964D324] rounded-full flex items-center justify-center">
											<ChevronDown
												size={20}
												className="md:w-6 md:h-6 w-4 h-4 text-[#5F5959] transition-transform duration-300"
											/>
										</div>
									)}
								</div>
							</button>
						</div>
					))}
				</div>
			</div>
		</div>
	)
}

export default FAQSection
