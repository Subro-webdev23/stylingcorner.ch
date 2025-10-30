import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FaChevronDown, FaChevronUp } from "react-icons/fa";

import { getTKey } from 'utils/language';

interface FAQItem {
	question: string
	answer: string
}

export const FAQ = () => {
	const { t } = useTranslation()

	const tKey = getTKey('home')
	const [activeIndex, setActiveIndex] = useState<number | null>(0)
	const toggleFAQ = (index: number) => {
		setActiveIndex(activeIndex === index ? null : index)
	}
	const faqData: FAQItem[] = [
		{
			question: t(tKey('faqs.headings.rescheduleAppointment')),
			answer: t(tKey('faqs.labels.ourPlatform'))
		},
		{
			question: t(tKey('faqs.headings.contactBusiness')),
			answer: t(tKey('faqs.labels.bookingAssist'))
		},
		{
			question: t(tKey('faqs.headings.bookAppointment')),
			answer: t(tKey('faqs.labels.findBusiness'))
		},
		{
			question: t(tKey('faqs.headings.securePayment')),
			answer: t(tKey('faqs.labels.securePayment'))
		}
	]

	return (
		<div className="w-full max-w-5xl mx-auto p-6 relative">
			<h2 className="text-[32px] md:text-[40px] font-bold text-center mb-10">
				<span
					className="text-md max-md:text-center text-primary"
					dangerouslySetInnerHTML={{ __html: t(tKey('headings.backup')) }}
				/>
			</h2>
			<div className="space-y-4 relative z-[99999]">
				{faqData.map((faq, index) => {
					const isActive = activeIndex === index;

					return (
						<div
							key={index}
							onClick={() => toggleFAQ(index)}
							className={`flex items-start p-4 rounded-[45px] md:rounded-full shadow-[0_2px_2px_rgba(0,0,0,0.15)] inset-shadow-md transition duration-300 cursor-pointer ${
								isActive
									? "bg-white"
									: "bg-transparent bg-opacity-80 hover:bg-opacity-90"
							}`}
						>
							{/* Serial Number */}
							<div className="w-10 flex-shrink-0 flex justify-center self-center items-center font-bold text-sm text-gray-600 mt-1">
								0{index + 1}
							</div>

							{/* Question & Answer */}
							<div className="flex-1 pl-4 pr-2 self-center">
								<div
									className={`font-semibold text-lg ${
										isActive ? "text-[#1E1A43]" : "text-[#1E1A43]"
									}`}
								>
									{faq.question}
								</div>
								{isActive && (
									<p className="text-sm text-gray-500 mt-1 md:pr-32">{faq.answer}</p>
								)}
							</div>

							{/* Arrow Button */}
							<div
								className={`w-12 h-12 mr-4 flex items-center self-center justify-center rounded-full border transition duration-300 ${
									isActive
										? "border-[#6E00B7] bg-[#6E00B7] text-white"
										: "border-gray-300 bg-gray-100 text-gray-500"
								}`}
							>
								{isActive ? <FaChevronUp size={12} /> : <FaChevronDown size={12} />}
							</div>
						</div>
					);
				})}
			</div>
		</div>
	)
}
