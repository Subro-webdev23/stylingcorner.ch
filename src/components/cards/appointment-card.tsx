import {
	ArrowPathIcon,
	CheckIcon,
	InformationCircleIcon,
	MapPinIcon,
	XMarkIcon
} from '@heroicons/react/24/outline'
import { pdf } from '@react-pdf/renderer'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import ReactQRCode from 'react-qr-code'
import { useNavigate } from 'react-router-dom'

import clsx from 'clsx'
import { DateTime } from 'luxon'
import QRCode from 'qrcode'

import {
	ClockIcon,
	ExclamationMarkIcon,
	InputCalendarIcon,
	OutlineGlobeIcon,
	OutlineMailIcon,
	OutlinePhoneIcon
} from 'assets/icons'
import { AppLayout } from 'components/app/layout'
import { Modal } from 'components/app/modal'
import { DateCard } from 'components/cards/date-card'
import { AppointmentStatus, mappedStatuses } from 'constants/constants'
import useIsMobile from 'hooks/useIsMobile'
import { ApppointmentDocument } from 'pages/user/appointments/pdf'
import { isWithinUpdateTime } from 'utils/appointment'
import { getAppLang, getTKey } from 'utils/language'
import { getServiceDisplayPrice } from 'utils/price'

interface AppointmentCardProps {
	id: string
	companyImage: string
	company: Company
	additionalInfo: string
	title: string
	payment_mode: string
	appointment: Appointment
	isDiscounted: boolean
	status?: AppointmentStatus
	relatedPerson?: Relation
	date: number
	service: Service
	categories: string[]
}

export const AppointmentCard = ({
	id,
	companyImage,
	company,
	service,
	title,
	appointment,
	isDiscounted,
	additionalInfo,
	payment_mode,
	relatedPerson,
	date,
	categories
}: AppointmentCardProps & { questions: Appointment['questions'] }) => {
	const [showModal, setShowModal] = useState(false)
	const isMobile = useIsMobile()
	const navigate = useNavigate()
	const { t } = useTranslation()
	const tKey = getTKey('userDashboard')

	const appLanguage = getAppLang()

	const navigation = [
		{
			name: t('navigations.labels.dashboard'),
			icon: (
				<svg
					xmlns="http://www.w3.org/2000/svg"
					width="25"
					height="24"
					viewBox="0 0 25 24"
					fill="none">
					<rect
						x="4.09961"
						y="15.5996"
						width="7.2"
						height="4.8"
						rx="1"
						stroke={location.pathname === '/user' ? '#123258' : '#7F9AB2'}
					/>
					<rect
						x="13.7"
						y="12"
						width="6"
						height="8.4"
						rx="1"
						stroke={location.pathname === '/user' ? '#123258' : '#7F9AB2'}
					/>
					<rect
						x="13.7002"
						y="4.80078"
						width="6"
						height="4.8"
						rx="1"
						stroke={location.pathname === '/user' ? '#123258' : '#7F9AB2'}
					/>
					<rect
						x="4.09961"
						y="4.80078"
						width="7.2"
						height="8.4"
						rx="1"
						stroke={location.pathname === '/user' ? '#123258' : '#7F9AB2'}
					/>
				</svg>
			),
			href: '/user'
		},
		{
			name: t('navigations.labels.myAppointments'),
			icon: (
				<svg
					xmlns="http://www.w3.org/2000/svg"
					width="27"
					height="24"
					viewBox="0 0 27 24"
					fill="none">
					<path
						d="M15.3846 18.0003C14.8 18.0003 14.3013 17.7939 13.8885 17.3811C13.4756 16.9682 13.2692 16.4695 13.2692 15.8849C13.2692 15.3003 13.4756 14.8016 13.8885 14.3888C14.3013 13.9759 14.8 13.7695 15.3846 13.7695C15.9692 13.7695 16.4679 13.9759 16.8808 14.3888C17.2936 14.8016 17.5 15.3003 17.5 15.8849C17.5 16.4695 17.2936 16.9682 16.8808 17.3811C16.4679 17.7939 15.9692 18.0003 15.3846 18.0003ZM6.11538 21.0003C5.65513 21.0003 5.27083 20.8461 4.9625 20.5378C4.65417 20.2295 4.5 19.8452 4.5 19.3849V6.61568C4.5 6.15543 4.65417 5.77114 4.9625 5.46281C5.27083 5.15447 5.65513 5.00031 6.11538 5.00031H7.8846V3.30801C7.8846 3.15287 7.93557 3.02434 8.0375 2.92241C8.13942 2.82049 8.26794 2.76953 8.42308 2.76953C8.57821 2.76953 8.70673 2.82049 8.80865 2.92241C8.91057 3.02434 8.96152 3.15287 8.96152 3.30801V5.00031H16.1154V3.26953C16.1154 3.12723 16.1631 3.00832 16.2587 2.91281C16.3542 2.81729 16.4731 2.76953 16.6154 2.76953C16.7577 2.76953 16.8766 2.81729 16.9721 2.91281C17.0676 3.00832 17.1154 3.12723 17.1154 3.26953V5.00031H18.8846C19.3449 5.00031 19.7292 5.15447 20.0375 5.46281C20.3458 5.77114 20.5 6.15543 20.5 6.61568V19.3849C20.5 19.8452 20.3458 20.2295 20.0375 20.5378C19.7292 20.8461 19.3449 21.0003 18.8846 21.0003H6.11538ZM6.11538 20.0003H18.8846C19.0385 20.0003 19.1795 19.9362 19.3077 19.808C19.4359 19.6798 19.5 19.5388 19.5 19.3849V10.6157H5.5V19.3849C5.5 19.5388 5.5641 19.6798 5.6923 19.808C5.82052 19.9362 5.96154 20.0003 6.11538 20.0003ZM5.5 9.61568H19.5V6.61568C19.5 6.46185 19.4359 6.32082 19.3077 6.19261C19.1795 6.06441 19.0385 6.00031 18.8846 6.00031H6.11538C5.96154 6.00031 5.82052 6.06441 5.6923 6.19261C5.5641 6.32082 5.5 6.46185 5.5 6.61568V9.61568Z"
						fill={location.pathname === '/user/appointments' ? '#123258' : '#7F9AB2'}
					/>
					<circle cx="21.5" cy="5" r="5" fill="#F84C6B" />
				</svg>
			),
			href: '/user/appointments'
		},
		{
			name: t('navigations.labels.relatedPersons'),
			icon: (
				<svg
					xmlns="http://www.w3.org/2000/svg"
					width="24"
					height="24"
					viewBox="0 0 24 24"
					fill="none">
					<path
						d="M17.625 14.7863C17.3658 14.2638 16.9856 13.8109 16.5159 13.4652C16.0463 13.1195 15.5008 12.891 14.925 12.7988C15.3793 12.4148 15.7527 11.9441 16.0231 11.4142C16.2935 10.8842 16.4556 10.3058 16.5 9.7125C16.8541 9.64029 17.1798 9.46727 17.4379 9.21426C17.696 8.96125 17.8755 8.63903 17.9547 8.2864C18.034 7.93376 18.0096 7.56574 17.8846 7.22663C17.7595 6.88752 17.5392 6.59178 17.25 6.375C17.3775 5.88 17.91 3.50625 16.755 2.35125C15.8925 1.5 14.58 1.68375 14.0175 1.81875C13.7475 1.53375 13.1625 1.125 12 1.125C10.3687 1.125 7.64245 1.125 6.7912 2.83125C6.11995 4.17 6.4162 5.9625 6.5287 6.58125C6.29645 6.82412 6.13373 7.12494 6.05758 7.45225C5.98143 7.77956 5.99464 8.12131 6.09584 8.44176C6.19703 8.76221 6.38249 9.04957 6.6328 9.27379C6.88312 9.498 7.18909 9.65082 7.5187 9.71625C7.56209 10.309 7.72303 10.8871 7.99215 11.417C8.26127 11.9468 8.63318 12.4178 9.0862 12.8025C8.51037 12.8947 7.9649 13.1232 7.49525 13.4689C7.0256 13.8146 6.64536 14.2676 6.3862 14.79C6.1687 14.8875 3.13495 14.9213 2.66245 17.7488L1.87495 22.44C1.86619 22.494 1.86936 22.5493 1.88424 22.602C1.89912 22.6547 1.92535 22.7034 1.96109 22.7449C1.99682 22.7863 2.0412 22.8195 2.09111 22.8419C2.14101 22.8644 2.19523 22.8757 2.24995 22.875H21.75C21.8047 22.8757 21.8589 22.8644 21.9088 22.8419C21.9587 22.8195 22.0031 22.7863 22.0388 22.7449C22.0746 22.7034 22.1008 22.6547 22.1157 22.602C22.1305 22.5493 22.1337 22.494 22.125 22.44L21.3375 17.745C20.8575 14.8763 17.91 14.9175 17.625 14.7863ZM16.6162 14.5913L13.875 14.0625V13.5H14.3362C14.772 13.4999 15.2023 13.5979 15.5951 13.7868C15.9878 13.9758 16.333 14.2507 16.605 14.5913H16.6162ZM10.875 14.37V13.7288C11.612 13.9257 12.3879 13.9257 13.125 13.7288V14.37C13.1233 14.4583 13.1529 14.5443 13.2085 14.6129C13.2641 14.6814 13.342 14.7282 13.4287 14.745L14.025 14.8613L11.9325 16.3388L9.94495 14.8688L10.5712 14.745C10.6579 14.7282 10.7359 14.6814 10.7914 14.6129C10.847 14.5443 10.8766 14.4583 10.875 14.37ZM11.7037 17.0963C11.7676 17.1423 11.8443 17.1671 11.9231 17.1671C12.0018 17.1671 12.0786 17.1423 12.1425 17.0963L14.49 15.4388L13.3987 22.125H10.6012L9.5137 15.4725L11.7037 17.0963ZM16.5 8.9325V7.245V6.87L16.5937 6.84C16.8003 6.93192 16.9744 7.08395 17.0933 7.27629C17.2122 7.46862 17.2704 7.69232 17.2603 7.91821C17.2502 8.14411 17.1722 8.36171 17.0366 8.54264C16.9009 8.72357 16.7139 8.85943 16.5 8.9325ZM7.4587 3.16875C8.10745 1.875 10.6387 1.875 12 1.875C13.215 1.875 13.53 2.40375 13.5412 2.41875C13.5818 2.50017 13.6505 2.56408 13.7347 2.59858C13.8188 2.63307 13.9127 2.6358 13.9987 2.60625C13.9987 2.60625 15.4612 2.115 16.2487 2.89125C17.0362 3.6675 16.7662 5.28375 16.5787 6.07875L16.0237 6.24375C15.6937 6.345 15.7687 6.705 15.7575 6.7425C15.1425 6.525 14.0962 6.0375 13.8825 5.16C13.8646 5.08979 13.8268 5.02625 13.7736 4.97707C13.7204 4.92789 13.6541 4.89517 13.5827 4.88287C13.5113 4.87058 13.4378 4.87923 13.3713 4.90778C13.3047 4.93633 13.2478 4.98355 13.2075 5.04375C12.6946 5.70571 11.9731 6.17486 11.16 6.375C10.2042 6.59307 9.22974 6.71865 8.24995 6.75C8.2312 6.6525 8.36245 6 7.87495 6C7.64818 6.00558 7.4239 6.04866 7.2112 6.1275C7.0987 5.43375 6.98245 4.125 7.4587 3.16875ZM6.74995 7.875C6.74922 7.71584 6.78226 7.55833 6.8469 7.41288C6.91155 7.26743 7.00632 7.13736 7.12495 7.03125L7.49995 6.90375V8.9325C7.28112 8.85513 7.09158 8.71197 6.95731 8.52265C6.82303 8.33333 6.75061 8.1071 6.74995 7.875ZM8.24995 9.375V7.5C9.28984 7.47778 10.3249 7.35216 11.34 7.125C12.1162 6.92803 12.8249 6.5251 13.3912 5.95875C13.9762 6.915 15.195 7.37625 15.75 7.545V9.375C15.75 10.3696 15.3549 11.3234 14.6516 12.0267C13.9483 12.7299 12.9945 13.125 12 13.125C11.0054 13.125 10.0516 12.7299 9.3483 12.0267C8.64504 11.3234 8.24995 10.3696 8.24995 9.375ZM9.6637 13.5H10.125V14.0625L7.39495 14.5913C7.66692 14.2507 8.0121 13.9758 8.40486 13.7868C8.79761 13.5979 9.22787 13.4999 9.6637 13.5ZM3.4012 17.8688C3.75745 15.7313 5.99245 15.6525 6.0937 15.6188C6.02472 15.92 5.99323 16.2286 5.99995 16.5375C5.61646 16.6135 5.26458 16.8028 4.98982 17.0809C4.71505 17.359 4.53004 17.7131 4.4587 18.0975L4.0837 20.0475C4.05372 20.2112 4.06044 20.3796 4.10339 20.5404C4.14633 20.7012 4.22443 20.8505 4.33204 20.9775C4.43966 21.1045 4.57411 21.206 4.72571 21.2747C4.87731 21.3435 5.04227 21.3777 5.2087 21.375H5.62495V20.625H5.21245C5.15698 20.6259 5.10199 20.6145 5.05146 20.5916C5.00092 20.5687 4.95611 20.5348 4.92023 20.4925C4.88436 20.4502 4.85833 20.4004 4.84401 20.3468C4.8297 20.2932 4.82746 20.2371 4.83745 20.1825L5.1937 18.2325C5.2432 17.9562 5.38827 17.7062 5.60353 17.526C5.81879 17.3459 6.09053 17.2472 6.3712 17.2472C6.65188 17.2472 6.92362 17.3459 7.13888 17.526C7.35413 17.7062 7.4992 17.9562 7.5487 18.2325L7.90495 20.1825C7.91495 20.2371 7.91271 20.2932 7.89839 20.3468C7.88408 20.4004 7.85805 20.4502 7.82217 20.4925C7.7863 20.5348 7.74148 20.5687 7.69095 20.5916C7.64042 20.6145 7.58543 20.6259 7.52995 20.625H7.12495V21.375H7.53745C7.70389 21.3777 7.86885 21.3435 8.02045 21.2747C8.17204 21.206 8.3065 21.1045 8.41411 20.9775C8.52173 20.8505 8.59983 20.7012 8.64277 20.5404C8.68572 20.3796 8.69244 20.2112 8.66245 20.0475L8.3062 18.0975C8.23386 17.7111 8.04663 17.3555 7.76899 17.0772C7.49134 16.7989 7.13619 16.6108 6.74995 16.5375C6.7382 16.1664 6.79542 15.7964 6.9187 15.4463L8.6962 15.1013L9.8437 22.125H2.69245L3.4012 17.8688ZM14.1562 22.125L15.3037 15.1013L17.0812 15.4463C17.3437 16.1963 17.2162 16.6463 17.25 17.6963C16.8965 17.7875 16.5884 18.0046 16.3835 18.3068C16.1786 18.6089 16.0909 18.9754 16.1369 19.3376C16.1829 19.6998 16.3594 20.0328 16.6334 20.2741C16.9073 20.5155 17.2599 20.6486 17.625 20.6486C17.99 20.6486 18.3426 20.5155 18.6165 20.2741C18.8905 20.0328 19.067 19.6998 19.113 19.3376C19.159 18.9754 19.0713 18.6089 18.8664 18.3068C18.6615 18.0046 18.3535 17.7875 18 17.6963C18 16.6275 18.0525 16.275 17.9062 15.6263C18.015 15.675 20.2425 15.75 20.5987 17.8763L21.3075 22.125H14.1562ZM17.625 18.375C17.7733 18.375 17.9183 18.419 18.0416 18.5014C18.165 18.5838 18.2611 18.7009 18.3179 18.838C18.3746 18.975 18.3895 19.1258 18.3605 19.2713C18.3316 19.4168 18.2602 19.5504 18.1553 19.6553C18.0504 19.7602 17.9168 19.8317 17.7713 19.8606C17.6258 19.8895 17.475 19.8747 17.3379 19.8179C17.2009 19.7611 17.0838 19.665 17.0014 19.5417C16.9189 19.4183 16.875 19.2733 16.875 19.125C16.875 18.9261 16.954 18.7353 17.0946 18.5947C17.2353 18.454 17.426 18.375 17.625 18.375Z"
						fill={location.pathname === '/related-persons' ? '#123258' : '#7F9AB2'}
					/>
				</svg>
			),
			href: '/related-persons'
		},
		{
			name: t('navigations.labels.documents'),
			icon: (
				<svg
					xmlns="http://www.w3.org/2000/svg"
					width="14"
					height="18"
					viewBox="0 0 14 18"
					fill="none">
					<path
						d="M3.65005 14.3498H10.35V13.6498H3.65005V14.3498ZM3.65005 10.3498H10.35V9.64981H3.65005V10.3498ZM1.80005 17.6998C1.36672 17.6998 1.00838 17.5581 0.725049 17.2748C0.441716 16.9915 0.300049 16.6331 0.300049 16.1998V1.7998C0.300049 1.36647 0.441716 1.00814 0.725049 0.724805C1.00838 0.441471 1.36672 0.299805 1.80005 0.299805H9.65005L13.7 4.3498V16.1998C13.7 16.6331 13.5584 16.9915 13.275 17.2748C12.9917 17.5581 12.6334 17.6998 12.2 17.6998H1.80005ZM9.30005 4.6998V0.999805H1.80005C1.60005 0.999805 1.41672 1.08314 1.25005 1.2498C1.08338 1.41647 1.00005 1.5998 1.00005 1.7998V16.1998C1.00005 16.3998 1.08338 16.5831 1.25005 16.7498C1.41672 16.9165 1.60005 16.9998 1.80005 16.9998H12.2C12.4 16.9998 12.5834 16.9165 12.75 16.7498C12.9167 16.5831 13 16.3998 13 16.1998V4.6998H9.30005Z"
						fill={location.pathname === '/user/documents' ? '#123258' : '#7F9AB2'}
					/>
				</svg>
			),
			href: '/user/documents'
		}
	]

	return (
		<div className="bg-white rounded-[22px] flex gap-x-3.5 p-3 card-shadow overflow-hidden">
			{showModal && (
				<Modal showCrossIcon={true} width="lg:w-[690px] w-full" onClose={() => setShowModal(false)}>
					<AppLayout renderDashboardHeader={isMobile} navigation={navigation}>
						<div className="flex flex-col lg:gap-y-6 gap-y-5 max-lg:mt-6">
							<div className="lg:pb-5 lg:border-b lg:border-[#D3E3F1] flex gap-x-3">
								<img
									src={companyImage}
									className="lg:w-[76px] lg:h-[76px] w-[65px] h-[61px] rounded-lg object-cover"
								/>

								<div className="flex flex-col gap-y-2 lg:grow">
									<h4 className="font-domine text-primary lg:text-[20px] text-lg font-bold lg:line-clamp-1 lg:whitespace-nowrap lg:overflow-hidden lg:text-ellipsis">
										{title}
									</h4>

									<div className="flex justify-between items-center">
										<div className="flex">
											{categories?.slice(0, 2)?.map((item, index) => (
												<div key={item} className="flex items-center">
													{index > 0 && (
														<div className="w-[10px] h-[10px] bg-[#D9D9D9] rounded-full mx-3" />
													)}
													<span className="text-secondary max-lg:text-sm font-semibold">
														{item}
													</span>
												</div>
											))}
										</div>
										<div className="flex gap-x-2 items-center whitespace-nowrap max-lg:hidden">
											<img src={InputCalendarIcon} className="w-[24px] h-[24px]" />
											<p className="text-sm text-secondary">
												{DateTime.fromMillis(date)
													.setLocale(appLanguage)
													.toFormat('cccc, dd. MMM yyyy')}
											</p>
											<svg
												xmlns="http://www.w3.org/2000/svg"
												width="20"
												height="20"
												viewBox="0 0 20 20"
												fill="none">
												<path
													d="M9.99935 18.3263C14.6017 18.3263 18.3327 14.5954 18.3327 9.993C18.3327 5.39063 14.6017 1.65967 9.99935 1.65967C5.39698 1.65967 1.66602 5.39063 1.66602 9.993C1.66602 14.5954 5.39698 18.3263 9.99935 18.3263Z"
													stroke="#123258"
													strokeLinecap="round"
													strokeLinejoin="round"
												/>
												<path
													d="M10 4.99316V9.99316L13.3333 11.6598"
													stroke="#123258"
													strokeLinecap="round"
													strokeLinejoin="round"
												/>
											</svg>
											<p className="text-sm text-secondary">
												{DateTime.fromMillis(date).toFormat('HH:mm')} -{' '}
												{DateTime.fromMillis(date)
													.plus({ minutes: Number(service.duration) })
													.toFormat('HH:mm')}
											</p>
										</div>
									</div>
								</div>
							</div>
							<div className="flex max-md:flex-col max-md:gap-y-2 md:justify-between md:items-center">
								<div className="flex gap-x-2 items-center">
									<h5 className="font-bold text-secondary">{t(tKey('labels.bookingFor'))}:</h5>
									<p className="text-secondary">
										{relatedPerson?.relation ?? t('appointment.create.labels.myself')}
									</p>
								</div>
								<div className="flex gap-x-2 items-center">
									<h5 className="font-bold text-secondary">{t('appointment.paymentMethod')}:</h5>
									<p className="text-secondary">
										{payment_mode === 'onsite' ? t('appointment.onsite') : t('appointment.online')}
									</p>
								</div>
							</div>
							<div className=" border-b border-[#D3E3F1] text-sm pb-3.5 -mt-1 lg:hidden flex jus gap-x-2 items-center whitespace-nowrap">
								<img src={InputCalendarIcon} className="w-[24px] h-[24px]" />
								<p className="text-sm text-secondary">
									{DateTime.fromMillis(date).setLocale(appLanguage).toFormat('cccc, dd. MMM yyyy')}
								</p>
								<svg
									xmlns="http://www.w3.org/2000/svg"
									width="20"
									height="20"
									viewBox="0 0 20 20"
									className="shrink-0"
									fill="none">
									<path
										d="M9.99935 18.3263C14.6017 18.3263 18.3327 14.5954 18.3327 9.993C18.3327 5.39063 14.6017 1.65967 9.99935 1.65967C5.39698 1.65967 1.66602 5.39063 1.66602 9.993C1.66602 14.5954 5.39698 18.3263 9.99935 18.3263Z"
										stroke="#123258"
										strokeLinecap="round"
										strokeLinejoin="round"
									/>
									<path
										d="M10 4.99316V9.99316L13.3333 11.6598"
										stroke="#123258"
										strokeLinecap="round"
										strokeLinejoin="round"
									/>
								</svg>
								<p className="text-sm text-secondary">
									{DateTime.fromMillis(date).toFormat('HH:mm')} -{' '}
									{DateTime.fromMillis(date)
										.plus({ minutes: Number(service.duration) })
										.toFormat('HH:mm')}
								</p>
							</div>
							<div className="flex flex-col lg:gap-y-3.5 gap-y-2">
								<h4 className="font-domine lg:text-lg font-bold text-primary">
									{t(tKey('appointmentCard.services'))}
								</h4>
								<div className="flex gap-x-3.5">
									<div className="px-3 py-0.5 rounded-full bg-[#D3E3F180] text-secondary">
										{service.name}
									</div>
								</div>
							</div>

							<div className="flex flex-col gap-y-3.5">
								<h4 className="font-domine text-lg font-bold text-primary">
									{t(tKey('appointmentCard.description'))}
								</h4>
								<div className="flex gap-x-3.5">
									<div className="text-secondary">{service?.description}</div>
								</div>
							</div>

							<div className="flex flex-col lg:gap-y-3.5 gap-y-2">
								<h4 className="font-domine lg:text-lg font-bold text-primary">
									{t('appointment.additionalInformation')}
								</h4>

								<p className="text-secondary">
									{additionalInfo ?? t('appointment.noAdditionalInformation')}
								</p>
							</div>
							<div className="p-2.5 shadow-xl mx-auto shadow-[#D3E3F1]">
								<ReactQRCode
									className="w-[164px] h-[164px]"
									value={`https://www.pro.stylingcorner.ch/appointment-details/${id}`}
								/>
							</div>
							<div className="flex gap-x-2.5 p-2 bg-[#FFFBEB] rounded items-center">
								<img src={ExclamationMarkIcon} />
								<p className="text-[#92400E] lg:text-sm text-xs">
									{t(tKey('appointmentCard.qrCodeAppointment'))}
								</p>
							</div>
							<div className="flex flex-col lg:gap-y-5 gap-y-3.5">
								<h4 className="font-domine lg:text-lg font-bold text-primary">
									{t(tKey('appointmentCard.contactDetails'))}
								</h4>
								<div className="flex flex-col gap-y-4">
									<div className="flex gap-x-2 max-lg:items-center">
										<img src={OutlinePhoneIcon} className="max-lg:h-6 max-lg:w-6" />
										<p className="text-primary max-lg:text-sm">{company?.phone}</p>
									</div>
									<div className="flex gap-x-2 max-lg:items-center">
										<img src={OutlineMailIcon} className="max-lg:h-6 max-lg:w-6" />
										<p className="text-primary max-lg:text-sm">{company?.email}</p>
									</div>
									<div className="flex gap-x-2 max-lg:items-center">
										<img src={OutlineGlobeIcon} className="max-lg:h-6 max-lg:w-6" />
										<p className="text-primary max-lg:text-sm">{company?.website}</p>
									</div>
									<div className="flex gap-x-2 max-lg:items-center">
										<MapPinIcon className="h-4 ml-1.5 w-4 text-[#5964D3]" />
										<p className="text-primary max-lg:text-sm">{`${company.address} ${company.address_no}, ${company.zip} ${company.city}`}</p>
									</div>
								</div>
							</div>

							<div className="flex flex-col gap-y-[13px]">
								<div className="py-[15px] lg:px-[131px] bg-[#D3E3F14D] text-primary items-center justify-center flex flex-col gap-y-2">
									<span className="text-sm">Total</span>
									<span className="font-bold font-domine text-sm">
										{getServiceDisplayPrice(appointment)}
									</span>
								</div>
							</div>
						</div>
					</AppLayout>
				</Modal>
			)}
			<DateCard date={date} />
			<div className="flex lg:hidden flex-col gap-y-[13px] grow">
				<div className="flex gap-x-2.5 w-full">
					<img
						src={companyImage}
						className="w-[73px] h-[67px] object-cover rounded"
						alt="company-image"
					/>
					<div className="flex">
						<div className="flex flex-col justify-between h-[67px]">
							<span className="text-primary text-xs font-semibold">
								{getServiceDisplayPrice(appointment)}
							</span>
						</div>
					</div>
				</div>

				<div className="flex flex-col gap-y-1">
					<h3 className="text-primary max-lg:text-sm font-semibold text-ellipsis overflow-hidden line-clamp-1">
						{title}
					</h3>

					<div className="flex">
						{categories.slice(0, 2)?.map((category, index) => (
							<div className="text-secondary text-xs" key={category}>
								{index > 0 && ', '}
								{category}
							</div>
						))}
					</div>
				</div>
				<div className="grid grid-cols-2 items-center gap-x-2">
					<button
						onClick={() => setShowModal(true)}
						className="py-2 flex font-bold justify-center items-center rounded border border-primary text-[10px]">
						{t(tKey('appointmentCard.details'))}
					</button>
					<button
						onClick={() => navigate(`/company-details/${company._id}`)}
						className="w-full bg-[#5964D3] text-white rounded max-lg:text-[10px] py-2 lg:px-3 border border-primary max-lg:px-0 font-bold">
						{t('appointment.profile')}
					</button>
				</div>
			</div>
			<div className="flex grow w-full max-lg:hidden">
				<div className="flex flex-col justify-between w-full">
					<div className="flex gap-x-7 w-full">
						<img
							src={companyImage}
							className="w-[73px] h-[67px] object-cover rounded"
							alt="company-image"
						/>
						<div className="flex w-full flex-col gap-y-1">
							<div className="flex justify-between items-center">
								<h3 className="text-primary text-2xl font-semibold text-ellipsis overflow-hidden line-clamp-1">
									{title}
								</h3>
							</div>
							<div className="flex">
								{categories.slice(0, 2)?.map((category, index) => (
									<div className="text-secondary text-base" key={category}>
										{index > 0 && ', '}
										{category}
									</div>
								))}
							</div>
							<span className="text-primary text-xs font-semibold mb-4">
								{getServiceDisplayPrice(appointment)}
							</span>
						</div>
					</div>
					<div className="grid grid-cols-2 items-center gap-x-1">
						<button
							onClick={() => setShowModal(true)}
							className="py-2 flex font-bold justify-center items-center rounded border border-primary text-base">
							{t(tKey('appointmentCard.details'))}
						</button>
						<button
							onClick={() => navigate(`/company-details/${company._id}`)}
							className="max-lg:w-[80px] bg-[#5964D3] text-white rounded max-lg:text-[10px] py-2 lg:px-3 !border !border-primary max-lg:px-0 font-bold">
							{t('appointment.companyPage')}
						</button>
					</div>
				</div>
			</div>
		</div>
	)
}

export const UpcomingAppointmentCard = ({
	id,
	date,
	company,
	companyImage,
	relatedPerson,
	status,
	service,
	additionalInfo,
	isDiscounted,
	onCancel,
	onUpdate,
	appointment,
	payment_mode,
	title,
	categories
}: AppointmentCardProps & {
	onCancel: (id: string) => void
	onUpdate: (id: string) => void
	questions: Appointment['questions']
}) => {
	const { t } = useTranslation()
	const isMobile = useIsMobile()

	const tKey = getTKey('userDashboard')
	const appLanguage = getAppLang()

	const [showModal, setShowModal] = useState(false)

	const navigation = [
		{
			name: t('navigations.labels.dashboard'),
			icon: (
				<svg
					xmlns="http://www.w3.org/2000/svg"
					width="25"
					height="24"
					viewBox="0 0 25 24"
					fill="none">
					<rect
						x="4.09961"
						y="15.5996"
						width="7.2"
						height="4.8"
						rx="1"
						stroke={location.pathname === '/user' ? '#123258' : '#7F9AB2'}
					/>
					<rect
						x="13.7"
						y="12"
						width="6"
						height="8.4"
						rx="1"
						stroke={location.pathname === '/user' ? '#123258' : '#7F9AB2'}
					/>
					<rect
						x="13.7002"
						y="4.80078"
						width="6"
						height="4.8"
						rx="1"
						stroke={location.pathname === '/user' ? '#123258' : '#7F9AB2'}
					/>
					<rect
						x="4.09961"
						y="4.80078"
						width="7.2"
						height="8.4"
						rx="1"
						stroke={location.pathname === '/user' ? '#123258' : '#7F9AB2'}
					/>
				</svg>
			),
			href: '/user'
		},
		{
			name: t('navigations.labels.myAppointments'),
			icon: (
				<svg
					xmlns="http://www.w3.org/2000/svg"
					width="27"
					height="24"
					viewBox="0 0 27 24"
					fill="none">
					<path
						d="M15.3846 18.0003C14.8 18.0003 14.3013 17.7939 13.8885 17.3811C13.4756 16.9682 13.2692 16.4695 13.2692 15.8849C13.2692 15.3003 13.4756 14.8016 13.8885 14.3888C14.3013 13.9759 14.8 13.7695 15.3846 13.7695C15.9692 13.7695 16.4679 13.9759 16.8808 14.3888C17.2936 14.8016 17.5 15.3003 17.5 15.8849C17.5 16.4695 17.2936 16.9682 16.8808 17.3811C16.4679 17.7939 15.9692 18.0003 15.3846 18.0003ZM6.11538 21.0003C5.65513 21.0003 5.27083 20.8461 4.9625 20.5378C4.65417 20.2295 4.5 19.8452 4.5 19.3849V6.61568C4.5 6.15543 4.65417 5.77114 4.9625 5.46281C5.27083 5.15447 5.65513 5.00031 6.11538 5.00031H7.8846V3.30801C7.8846 3.15287 7.93557 3.02434 8.0375 2.92241C8.13942 2.82049 8.26794 2.76953 8.42308 2.76953C8.57821 2.76953 8.70673 2.82049 8.80865 2.92241C8.91057 3.02434 8.96152 3.15287 8.96152 3.30801V5.00031H16.1154V3.26953C16.1154 3.12723 16.1631 3.00832 16.2587 2.91281C16.3542 2.81729 16.4731 2.76953 16.6154 2.76953C16.7577 2.76953 16.8766 2.81729 16.9721 2.91281C17.0676 3.00832 17.1154 3.12723 17.1154 3.26953V5.00031H18.8846C19.3449 5.00031 19.7292 5.15447 20.0375 5.46281C20.3458 5.77114 20.5 6.15543 20.5 6.61568V19.3849C20.5 19.8452 20.3458 20.2295 20.0375 20.5378C19.7292 20.8461 19.3449 21.0003 18.8846 21.0003H6.11538ZM6.11538 20.0003H18.8846C19.0385 20.0003 19.1795 19.9362 19.3077 19.808C19.4359 19.6798 19.5 19.5388 19.5 19.3849V10.6157H5.5V19.3849C5.5 19.5388 5.5641 19.6798 5.6923 19.808C5.82052 19.9362 5.96154 20.0003 6.11538 20.0003ZM5.5 9.61568H19.5V6.61568C19.5 6.46185 19.4359 6.32082 19.3077 6.19261C19.1795 6.06441 19.0385 6.00031 18.8846 6.00031H6.11538C5.96154 6.00031 5.82052 6.06441 5.6923 6.19261C5.5641 6.32082 5.5 6.46185 5.5 6.61568V9.61568Z"
						fill={location.pathname === '/user/appointments' ? '#123258' : '#7F9AB2'}
					/>
					<circle cx="21.5" cy="5" r="5" fill="#F84C6B" />
				</svg>
			),
			href: '/user/appointments'
		},
		{
			name: t('navigations.labels.relatedPersons'),
			icon: (
				<svg
					xmlns="http://www.w3.org/2000/svg"
					width="24"
					height="24"
					viewBox="0 0 24 24"
					fill="none">
					<path
						d="M17.625 14.7863C17.3658 14.2638 16.9856 13.8109 16.5159 13.4652C16.0463 13.1195 15.5008 12.891 14.925 12.7988C15.3793 12.4148 15.7527 11.9441 16.0231 11.4142C16.2935 10.8842 16.4556 10.3058 16.5 9.7125C16.8541 9.64029 17.1798 9.46727 17.4379 9.21426C17.696 8.96125 17.8755 8.63903 17.9547 8.2864C18.034 7.93376 18.0096 7.56574 17.8846 7.22663C17.7595 6.88752 17.5392 6.59178 17.25 6.375C17.3775 5.88 17.91 3.50625 16.755 2.35125C15.8925 1.5 14.58 1.68375 14.0175 1.81875C13.7475 1.53375 13.1625 1.125 12 1.125C10.3687 1.125 7.64245 1.125 6.7912 2.83125C6.11995 4.17 6.4162 5.9625 6.5287 6.58125C6.29645 6.82412 6.13373 7.12494 6.05758 7.45225C5.98143 7.77956 5.99464 8.12131 6.09584 8.44176C6.19703 8.76221 6.38249 9.04957 6.6328 9.27379C6.88312 9.498 7.18909 9.65082 7.5187 9.71625C7.56209 10.309 7.72303 10.8871 7.99215 11.417C8.26127 11.9468 8.63318 12.4178 9.0862 12.8025C8.51037 12.8947 7.9649 13.1232 7.49525 13.4689C7.0256 13.8146 6.64536 14.2676 6.3862 14.79C6.1687 14.8875 3.13495 14.9213 2.66245 17.7488L1.87495 22.44C1.86619 22.494 1.86936 22.5493 1.88424 22.602C1.89912 22.6547 1.92535 22.7034 1.96109 22.7449C1.99682 22.7863 2.0412 22.8195 2.09111 22.8419C2.14101 22.8644 2.19523 22.8757 2.24995 22.875H21.75C21.8047 22.8757 21.8589 22.8644 21.9088 22.8419C21.9587 22.8195 22.0031 22.7863 22.0388 22.7449C22.0746 22.7034 22.1008 22.6547 22.1157 22.602C22.1305 22.5493 22.1337 22.494 22.125 22.44L21.3375 17.745C20.8575 14.8763 17.91 14.9175 17.625 14.7863ZM16.6162 14.5913L13.875 14.0625V13.5H14.3362C14.772 13.4999 15.2023 13.5979 15.5951 13.7868C15.9878 13.9758 16.333 14.2507 16.605 14.5913H16.6162ZM10.875 14.37V13.7288C11.612 13.9257 12.3879 13.9257 13.125 13.7288V14.37C13.1233 14.4583 13.1529 14.5443 13.2085 14.6129C13.2641 14.6814 13.342 14.7282 13.4287 14.745L14.025 14.8613L11.9325 16.3388L9.94495 14.8688L10.5712 14.745C10.6579 14.7282 10.7359 14.6814 10.7914 14.6129C10.847 14.5443 10.8766 14.4583 10.875 14.37ZM11.7037 17.0963C11.7676 17.1423 11.8443 17.1671 11.9231 17.1671C12.0018 17.1671 12.0786 17.1423 12.1425 17.0963L14.49 15.4388L13.3987 22.125H10.6012L9.5137 15.4725L11.7037 17.0963ZM16.5 8.9325V7.245V6.87L16.5937 6.84C16.8003 6.93192 16.9744 7.08395 17.0933 7.27629C17.2122 7.46862 17.2704 7.69232 17.2603 7.91821C17.2502 8.14411 17.1722 8.36171 17.0366 8.54264C16.9009 8.72357 16.7139 8.85943 16.5 8.9325ZM7.4587 3.16875C8.10745 1.875 10.6387 1.875 12 1.875C13.215 1.875 13.53 2.40375 13.5412 2.41875C13.5818 2.50017 13.6505 2.56408 13.7347 2.59858C13.8188 2.63307 13.9127 2.6358 13.9987 2.60625C13.9987 2.60625 15.4612 2.115 16.2487 2.89125C17.0362 3.6675 16.7662 5.28375 16.5787 6.07875L16.0237 6.24375C15.6937 6.345 15.7687 6.705 15.7575 6.7425C15.1425 6.525 14.0962 6.0375 13.8825 5.16C13.8646 5.08979 13.8268 5.02625 13.7736 4.97707C13.7204 4.92789 13.6541 4.89517 13.5827 4.88287C13.5113 4.87058 13.4378 4.87923 13.3713 4.90778C13.3047 4.93633 13.2478 4.98355 13.2075 5.04375C12.6946 5.70571 11.9731 6.17486 11.16 6.375C10.2042 6.59307 9.22974 6.71865 8.24995 6.75C8.2312 6.6525 8.36245 6 7.87495 6C7.64818 6.00558 7.4239 6.04866 7.2112 6.1275C7.0987 5.43375 6.98245 4.125 7.4587 3.16875ZM6.74995 7.875C6.74922 7.71584 6.78226 7.55833 6.8469 7.41288C6.91155 7.26743 7.00632 7.13736 7.12495 7.03125L7.49995 6.90375V8.9325C7.28112 8.85513 7.09158 8.71197 6.95731 8.52265C6.82303 8.33333 6.75061 8.1071 6.74995 7.875ZM8.24995 9.375V7.5C9.28984 7.47778 10.3249 7.35216 11.34 7.125C12.1162 6.92803 12.8249 6.5251 13.3912 5.95875C13.9762 6.915 15.195 7.37625 15.75 7.545V9.375C15.75 10.3696 15.3549 11.3234 14.6516 12.0267C13.9483 12.7299 12.9945 13.125 12 13.125C11.0054 13.125 10.0516 12.7299 9.3483 12.0267C8.64504 11.3234 8.24995 10.3696 8.24995 9.375ZM9.6637 13.5H10.125V14.0625L7.39495 14.5913C7.66692 14.2507 8.0121 13.9758 8.40486 13.7868C8.79761 13.5979 9.22787 13.4999 9.6637 13.5ZM3.4012 17.8688C3.75745 15.7313 5.99245 15.6525 6.0937 15.6188C6.02472 15.92 5.99323 16.2286 5.99995 16.5375C5.61646 16.6135 5.26458 16.8028 4.98982 17.0809C4.71505 17.359 4.53004 17.7131 4.4587 18.0975L4.0837 20.0475C4.05372 20.2112 4.06044 20.3796 4.10339 20.5404C4.14633 20.7012 4.22443 20.8505 4.33204 20.9775C4.43966 21.1045 4.57411 21.206 4.72571 21.2747C4.87731 21.3435 5.04227 21.3777 5.2087 21.375H5.62495V20.625H5.21245C5.15698 20.6259 5.10199 20.6145 5.05146 20.5916C5.00092 20.5687 4.95611 20.5348 4.92023 20.4925C4.88436 20.4502 4.85833 20.4004 4.84401 20.3468C4.8297 20.2932 4.82746 20.2371 4.83745 20.1825L5.1937 18.2325C5.2432 17.9562 5.38827 17.7062 5.60353 17.526C5.81879 17.3459 6.09053 17.2472 6.3712 17.2472C6.65188 17.2472 6.92362 17.3459 7.13888 17.526C7.35413 17.7062 7.4992 17.9562 7.5487 18.2325L7.90495 20.1825C7.91495 20.2371 7.91271 20.2932 7.89839 20.3468C7.88408 20.4004 7.85805 20.4502 7.82217 20.4925C7.7863 20.5348 7.74148 20.5687 7.69095 20.5916C7.64042 20.6145 7.58543 20.6259 7.52995 20.625H7.12495V21.375H7.53745C7.70389 21.3777 7.86885 21.3435 8.02045 21.2747C8.17204 21.206 8.3065 21.1045 8.41411 20.9775C8.52173 20.8505 8.59983 20.7012 8.64277 20.5404C8.68572 20.3796 8.69244 20.2112 8.66245 20.0475L8.3062 18.0975C8.23386 17.7111 8.04663 17.3555 7.76899 17.0772C7.49134 16.7989 7.13619 16.6108 6.74995 16.5375C6.7382 16.1664 6.79542 15.7964 6.9187 15.4463L8.6962 15.1013L9.8437 22.125H2.69245L3.4012 17.8688ZM14.1562 22.125L15.3037 15.1013L17.0812 15.4463C17.3437 16.1963 17.2162 16.6463 17.25 17.6963C16.8965 17.7875 16.5884 18.0046 16.3835 18.3068C16.1786 18.6089 16.0909 18.9754 16.1369 19.3376C16.1829 19.6998 16.3594 20.0328 16.6334 20.2741C16.9073 20.5155 17.2599 20.6486 17.625 20.6486C17.99 20.6486 18.3426 20.5155 18.6165 20.2741C18.8905 20.0328 19.067 19.6998 19.113 19.3376C19.159 18.9754 19.0713 18.6089 18.8664 18.3068C18.6615 18.0046 18.3535 17.7875 18 17.6963C18 16.6275 18.0525 16.275 17.9062 15.6263C18.015 15.675 20.2425 15.75 20.5987 17.8763L21.3075 22.125H14.1562ZM17.625 18.375C17.7733 18.375 17.9183 18.419 18.0416 18.5014C18.165 18.5838 18.2611 18.7009 18.3179 18.838C18.3746 18.975 18.3895 19.1258 18.3605 19.2713C18.3316 19.4168 18.2602 19.5504 18.1553 19.6553C18.0504 19.7602 17.9168 19.8317 17.7713 19.8606C17.6258 19.8895 17.475 19.8747 17.3379 19.8179C17.2009 19.7611 17.0838 19.665 17.0014 19.5417C16.9189 19.4183 16.875 19.2733 16.875 19.125C16.875 18.9261 16.954 18.7353 17.0946 18.5947C17.2353 18.454 17.426 18.375 17.625 18.375Z"
						fill={location.pathname === '/related-persons' ? '#123258' : '#7F9AB2'}
					/>
				</svg>
			),
			href: '/related-persons'
		},
		{
			name: t('navigations.labels.documents'),
			icon: (
				<svg
					xmlns="http://www.w3.org/2000/svg"
					width="14"
					height="18"
					viewBox="0 0 14 18"
					fill="none">
					<path
						d="M3.65005 14.3498H10.35V13.6498H3.65005V14.3498ZM3.65005 10.3498H10.35V9.64981H3.65005V10.3498ZM1.80005 17.6998C1.36672 17.6998 1.00838 17.5581 0.725049 17.2748C0.441716 16.9915 0.300049 16.6331 0.300049 16.1998V1.7998C0.300049 1.36647 0.441716 1.00814 0.725049 0.724805C1.00838 0.441471 1.36672 0.299805 1.80005 0.299805H9.65005L13.7 4.3498V16.1998C13.7 16.6331 13.5584 16.9915 13.275 17.2748C12.9917 17.5581 12.6334 17.6998 12.2 17.6998H1.80005ZM9.30005 4.6998V0.999805H1.80005C1.60005 0.999805 1.41672 1.08314 1.25005 1.2498C1.08338 1.41647 1.00005 1.5998 1.00005 1.7998V16.1998C1.00005 16.3998 1.08338 16.5831 1.25005 16.7498C1.41672 16.9165 1.60005 16.9998 1.80005 16.9998H12.2C12.4 16.9998 12.5834 16.9165 12.75 16.7498C12.9167 16.5831 13 16.3998 13 16.1998V4.6998H9.30005Z"
						fill={location.pathname === '/user/documents' ? '#123258' : '#7F9AB2'}
					/>
				</svg>
			),
			href: '/user/documents'
		}
	]

	const generateInvoice = (appointment: Appointment) => {
		const generatePdf = async () => {
			const qrCodeURL = await QRCode.toDataURL(
				`https://pro.stylingcorner.ch/appointment-details/${appointment._id}`,
				{
					margin: 0,
					width: 80
				}
			)
			const blob = await pdf(
				<ApppointmentDocument qrCodeURL={qrCodeURL} appointment={appointment} />
			).toBlob()
			const url = URL.createObjectURL(blob)

			const fileName = `${appointment.id_client.fname + '_' + DateTime.fromMillis(appointment.from).toFormat('dd.LL.yyyy')}_appointment.pdf`
			const link = document.createElement('a')
			link.href = url
			link.download = `${fileName}.pdf`
			link.target = '_blank'

			document.body.appendChild(link)
			link.click()

			document.body.removeChild(link)
		}
		generatePdf()
	}

	return (
		<div className="p-3 bg-white flex gap-x-3.5 card-shadow w-full">
			{showModal && (
				<Modal showCrossIcon={true} width="lg:w-[690px] w-full" onClose={() => setShowModal(false)}>
					<AppLayout renderDashboardHeader={isMobile} navigation={navigation}>
						<div className="flex flex-col lg:gap-y-6 gap-y-5 max-lg:mt-6">
							<div className="lg:pb-5 lg:border-b lg:border-[#D3E3F1] flex gap-x-3">
								<img
									src={companyImage}
									className="lg:w-[76px] lg:h-[76px] w-[65px] h-[61px] rounded-lg"
								/>

								<div className="flex flex-col gap-y-2 lg:grow">
									<h4 className="font-domine text-primary lg:text-[20px] text-lg font-bold lg:line-clamp-1 lg:whitespace-nowrap lg:overflow-hidden lg:text-ellipsis">
										{title}
									</h4>
									<div className="flex justify-between items-center">
										<div className="flex">
											{categories?.slice(0, 2)?.map((item, index) => (
												<div key={item} className="flex items-center">
													{index > 0 && (
														<div className="w-[10px] h-[10px] bg-[#D9D9D9] rounded-full mx-3" />
													)}
													<span className="text-secondary max-lg:text-sm font-semibold">
														{item}
													</span>
												</div>
											))}
										</div>
										<div className="flex gap-x-2 items-center whitespace-nowrap max-lg:hidden">
											<img src={InputCalendarIcon} className="w-[24px] h-[24px]" />
											<p className="text-sm text-secondary">
												{DateTime.fromMillis(date)
													.setLocale(appLanguage)
													.toFormat('cccc, dd. MMM. yyyy')}
											</p>
											<svg
												xmlns="http://www.w3.org/2000/svg"
												width="20"
												height="20"
												viewBox="0 0 20 20"
												fill="none">
												<path
													d="M9.99935 18.3263C14.6017 18.3263 18.3327 14.5954 18.3327 9.993C18.3327 5.39063 14.6017 1.65967 9.99935 1.65967C5.39698 1.65967 1.66602 5.39063 1.66602 9.993C1.66602 14.5954 5.39698 18.3263 9.99935 18.3263Z"
													stroke="#123258"
													strokeLinecap="round"
													strokeLinejoin="round"
												/>
												<path
													d="M10 4.99316V9.99316L13.3333 11.6598"
													stroke="#123258"
													strokeLinecap="round"
													strokeLinejoin="round"
												/>
											</svg>
											<p className="text-sm text-secondary">
												{DateTime.fromMillis(date).toFormat('HH:mm')} -{' '}
												{DateTime.fromMillis(date)
													.plus({ minutes: Number(service.duration) })
													.toFormat('HH:mm')}
											</p>
										</div>
									</div>
								</div>
							</div>
							<div className="flex max-md:flex-col max-md:gap-y-2 md:justify-between md:items-center">
								<div className="flex gap-x-2 items-center">
									<h5 className="font-bold text-secondary">{t(tKey('labels.bookingFor'))}:</h5>
									<p className="text-secondary">
										{relatedPerson?.relation ?? t('appointment.create.labels.myself')}
									</p>
								</div>
								<div className="flex gap-x-2 items-center">
									<h5 className="font-bold text-secondary">{t('appointment.paymentMethod')}:</h5>
									<p className="text-secondary">
										{payment_mode === 'onsite' ? t('appointment.onsite') : t('appointment.online')}
									</p>
								</div>
							</div>

							<div className=" border-b border-[#D3E3F1] text-sm pb-3.5 -mt-1 lg:hidden flex jus gap-x-2 items-center whitespace-nowrap">
								<img src={InputCalendarIcon} className="w-[24px] h-[24px]" />
								<p className="text-sm text-secondary">
									{DateTime.fromMillis(date).setLocale(appLanguage).toFormat('cccc, dd. MMM yyyy')}
								</p>
								<svg
									xmlns="http://www.w3.org/2000/svg"
									width="20"
									height="20"
									viewBox="0 0 20 20"
									className="shrink-0"
									fill="none">
									<path
										d="M9.99935 18.3263C14.6017 18.3263 18.3327 14.5954 18.3327 9.993C18.3327 5.39063 14.6017 1.65967 9.99935 1.65967C5.39698 1.65967 1.66602 5.39063 1.66602 9.993C1.66602 14.5954 5.39698 18.3263 9.99935 18.3263Z"
										stroke="#123258"
										strokeLinecap="round"
										strokeLinejoin="round"
									/>
									<path
										d="M10 4.99316V9.99316L13.3333 11.6598"
										stroke="#123258"
										strokeLinecap="round"
										strokeLinejoin="round"
									/>
								</svg>
								<p className="text-sm text-secondary">
									{DateTime.fromMillis(date).toFormat('HH:mm')} -{' '}
									{DateTime.fromMillis(date)
										.plus({ minutes: Number(service.duration) })
										.toFormat('HH:mm')}
								</p>
							</div>
							<div className="flex flex-col lg:gap-y-3.5 gap-y-2">
								<h4 className="font-domine lg:text-lg font-bold text-primary">
									{t(tKey('pastAppointmentCard.services'))}
								</h4>
								<div className="flex gap-x-3.5">
									<div className="px-3 py-0.5 rounded-full bg-[#D3E3F180] text-secondary">
										{service.name}
									</div>
								</div>
							</div>

							<div className="flex flex-col gap-y-3.5">
								<h4 className="font-domine text-lg font-bold text-primary">
									{t(tKey('pastAppointmentCard.description'))}
								</h4>
								<div className="flex gap-x-3.5">
									<div className="text-secondary">{service?.description}</div>
								</div>
							</div>

							<div className="flex flex-col lg:gap-y-3.5 gap-y-2">
								<h4 className="font-domine lg:text-lg font-bold text-primary">
									{t('appointment.additionalInformation')}
								</h4>
								<p className="text-secondary">
									{additionalInfo ?? t('appointment.noAdditionalInformation')}
								</p>
							</div>
							<div className="p-2.5 shadow-xl mx-auto shadow-[#D3E3F1]">
								<ReactQRCode
									className="w-[164px] h-[164px]"
									value={`https://www.pro.stylingcorner.ch/appointment-details/${id}`}
								/>
							</div>
							<div className="flex gap-x-2.5 p-2 bg-[#FFFBEB] rounded items-center">
								<img src={ExclamationMarkIcon} />
								<p className="text-[#92400E] lg:text-sm text-xs">
									{t(tKey('pastAppointmentCard.qrCodeAppointment'))}
								</p>
							</div>
							<div className="flex flex-col lg:gap-y-5 gap-y-3.5">
								<h4 className="font-domine lg:text-lg font-bold text-primary">
									{' '}
									{t(tKey('pastAppointmentCard.contactDetails'))}
								</h4>
								<div className="flex flex-col gap-y-4">
									<div className="flex gap-x-2 max-lg:items-center">
										<img src={OutlinePhoneIcon} className="max-lg:h-6 max-lg:w-6" />
										<p className="text-primary max-lg:text-sm">{company?.phone}</p>
									</div>
									<div className="flex gap-x-2 max-lg:items-center">
										<img src={OutlineMailIcon} className="max-lg:h-6 max-lg:w-6" />
										<p className="text-primary max-lg:text-sm">{company?.email}</p>
									</div>
									<div className="flex gap-x-2 max-lg:items-center">
										<img src={OutlineGlobeIcon} className="max-lg:h-6 max-lg:w-6" />
										<p className="text-primary max-lg:text-sm">{company?.website}</p>
									</div>
									<div className="flex gap-x-2 max-lg:items-center">
										<MapPinIcon className="h-4 ml-1.5 w-4 text-[#5964D3]" />
										<p className="text-primary max-lg:text-sm">{`${company.address} ${company.address_no}, ${company.zip} ${company.city}`}</p>
									</div>
								</div>
							</div>

							<div className="flex flex-col gap-y-[13px]">
								<div className="py-[15px] lg:px-[131px] bg-[#D3E3F14D] text-primary items-center justify-center flex flex-col gap-y-2">
									<span className="text-sm">Total</span>
									<span className="font-bold font-domine text-sm">
										{getServiceDisplayPrice(appointment)}
									</span>
								</div>
							</div>
						</div>
					</AppLayout>
				</Modal>
			)}
			<DateCard date={date} variant="appointment" />
			<div
				onClick={() => setShowModal(true)}
				className="cursor-pointer flex flex-col gap-y-[7.5px] grow">
				<div className="flex flex-col gap-y-1">
					<h5 className="line-clamp-1 text-sm text-ellipsis text-primary font-semibold">{title}</h5>
					<div className="flex">
						{categories.slice(0, 2)?.map((category, index) => (
							<div className="text-secondary text-xs" key={category}>
								{index > 0 && ', '}
								{category}
							</div>
						))}
					</div>
					<p className="text-primary text-xs font-semibold">
						{getServiceDisplayPrice(appointment)}
					</p>
					<p
						onClick={event => {
							event.stopPropagation()
							generateInvoice(appointment)
						}}
						className="text-primary-light hover:underline cursor-pointer text-xs">
						{t('appointment.generateInvoice')}
					</p>
				</div>

				<div
					className={clsx(
						'flex items-end justify-between',
						isWithinUpdateTime(date, status as string) ? 'mt-0' : 'mt-2.5'
					)}>
					<p
						className={clsx('text-sm items-center flex gap-x-1', {
							'text-[#2EEBE2]': status === AppointmentStatus.CONFIRMED,
							'text-[#F5B715]': status === AppointmentStatus.PENDING,
							'text-[#F84C6B]': status === AppointmentStatus.CANCELLED,
							'text-[#26B6A6]': status === AppointmentStatus.COMPLETED,
							'text-orange-500': status === AppointmentStatus.PENDENT
						})}>
						{mappedStatuses[status as AppointmentStatus]}
						<CheckIcon className="h-4 w-4" />
					</p>
					<div className="flex flex-col gap-y-0.5">
						<p
							onClick={event => {
								event.stopPropagation()
								onCancel(id as string)
							}}
							className="text-xs flex items-center gap-x-1 text-[#F84C6B]">
							<XMarkIcon className="h-3 w-3 border border-[#F84C6B] rounded-full" />
							{t(tKey('upcomingAppointmentCard.cancel'))}
						</p>

						{isWithinUpdateTime(date, status as string) && (
							<p
								onClick={event => {
									event.stopPropagation()
									onUpdate(id as string)
								}}
								className="text-xs flex items-center gap-x-1 text-yellow-600">
								<ArrowPathIcon className="h-3 w-3 border border-yellow-600 rounded-full" />
								{t(tKey('upcomingAppointmentCard.update'))}
							</p>
						)}
					</div>
				</div>
			</div>
		</div>
	)
}

export const PastAppointmentCard = ({
	id,
	companyImage,
	service,
	title,
	date,
	isDiscounted,
	appointment,
	appointmentNumber,
	categories
}: AppointmentCardProps & { appointmentNumber: number }) => {
	const { t } = useTranslation()
	const navigate = useNavigate()
	const tKey = getTKey('userDashboard')

	const appLanguage = getAppLang()

	const generateInvoice = (appointment: Appointment) => {
		const generatePdf = async () => {
			const qrCodeURL = await QRCode.toDataURL(
				`https://pro.stylingcorner.ch/appointment-details/${appointment._id}`,
				{
					margin: 0,
					width: 80
				}
			)
			const blob = await pdf(
				<ApppointmentDocument qrCodeURL={qrCodeURL} appointment={appointment} />
			).toBlob()
			const url = URL.createObjectURL(blob)

			const fileName = `${appointment.id_client.fname + '_' + DateTime.fromMillis(appointment.from).toFormat('dd.LL.yyyy')}_appointment.pdf`
			const link = document.createElement('a')
			link.href = url
			link.download = `${fileName}.pdf`
			link.target = '_blank'

			document.body.appendChild(link)
			link.click()

			document.body.removeChild(link)
		}
		generatePdf()
	}

	return (
		<div className="p-3 bg-white flex flex-col gap-y-5 card-shadow">
			<div className="flex gap-x-[7px]">
				<img src={companyImage} className="w-[59px] h-[53px] rounded-lg object-cover" />
				<div className="flex flex-col gap-y-0.5 grow">
					<div className="flex items-center justify-between">
						<h5 className="text-ellipsis text-sm font-semibold line-clamp-1">{title}</h5>

						<p className="text-xs font-semibold text-primary whitespace-nowrap">
							{getServiceDisplayPrice(appointment)}
						</p>
					</div>
					<div className="flex items-center justify-between">
						<div className="flex">
							{categories.slice(0, 2)?.map((category, index) => (
								<div className="text-secondary text-xs" key={category}>
									{index > 0 && ', '}
									{category}
								</div>
							))}
						</div>
						<p className="text-xs text-secondary">
							{appointmentNumber.toString().padStart(7, '0')}
						</p>
					</div>
				</div>
			</div>
			<div className="flex items-center justify-between">
				<div className="flex flex-col gap-0.5">
					<div className="flex gap-x-1.5 items-center">
						<img src={ClockIcon} className="h-3 w-3" />
						<p className="text-xs text-secondary">
							{DateTime.fromMillis(date).setLocale(appLanguage).toFormat('cccc, dd. MMM yyyy')}
						</p>
					</div>
					<p
						onClick={event => {
							event.stopPropagation()
							generateInvoice(appointment)
						}}
						className="text-xs cursor-pointer text-primary-light hover:underline">
						{t('appointment.generateInvoice')}
					</p>
				</div>
				<button
					onClick={() => navigate(`/user/appointments/details/${id}`)}
					className="py-2 px-3.5 items-center whitespace-nowrap text-[#FFF] text-[10px] font-bold bg-primary-light border border-primary rounded flex gap-x-1">
					<InformationCircleIcon className="h-5 w-5" />
					<span>{t(tKey('pastAppointmentCard.details'))}</span>
				</button>
			</div>
		</div>
	)
}
