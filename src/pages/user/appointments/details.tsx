import { CheckIcon, ChevronLeftIcon, QuestionMarkCircleIcon } from '@heroicons/react/24/outline'
import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useNavigate, useParams } from 'react-router-dom'

import clsx from 'clsx'
import { DateTime } from 'luxon'

import { ProfilePhotoIcon } from 'assets/icons'
import { Spinner } from 'components/animations/spinner'
import { AppLayout } from 'components/app/layout'
import { AppointmentStatus, mappedStatuses } from 'constants/constants'
import { useAppSelector } from 'hooks'
import useIsMobile from 'hooks/useIsMobile'
import { Link } from 'react-router-dom'
import appointmentService from 'services/appointment-service'
import notesService from 'services/notes-service'
import { getTime } from 'utils/date'
import { getAppLang, getTKey } from 'utils/language'
import { getServiceDisplayPrice } from 'utils/price'

import './notes.css'

export const AppointmentDetails = () => {
	const params = useParams()
	const { t } = useTranslation()
	const navigate = useNavigate()
	const isMobile = useIsMobile()
	const { id: appointmentId } = params

	const appLanguage = getAppLang()
	const tKey = getTKey('appointment')

	const user = useAppSelector(state => state.user)

	const [appointment, setAppointment] = useState<Appointment>()
	const [documents, setDocuments] = useState<UserDocument>()
	const [notes, setNotes] = useState<UserNote[]>()
	const [isLoading, setIsLoading] = useState(true)

	useEffect(() => {
		if (appointmentId) {
			notesService.getAppointmentNotes(appointmentId).then(res => setNotes(res))
			appointmentService.getAppointmentDocuments(appointmentId).then(res => setDocuments(res))
		}
	}, [appointmentId])

	useEffect(() => {
		if (user._id && appointmentId) {
			appointmentService
				.getAppointmentByUserId()
				.then(response => {
					const selectedAppointment = response.find(res => res._id === appointmentId)
					setAppointment(selectedAppointment)
				})
				.finally(() => setIsLoading(false))
		}
	}, [user, appointmentId])

	if (isLoading) {
		return (
			<AppLayout renderDashboardHeader>
				<div className="fixed top-1/2 -translate-y-1/2 h-full w-full left-1/2 -translate-x-1/2 bg-black bg-opacity-70 z-50">
					<div className="fixed top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2">
						<Spinner className=" h-8 w-8 mb-2" />
						<span className="whitespace-nowrap text-black -ml-9 text-xl animate-pulse">
							Please Wait...
						</span>
					</div>
				</div>
			</AppLayout>
		)
	}

	return (
		<AppLayout renderDashboardHeader>
			<div className="lg:px-[60px] pt-8 px-4 pb-5 flex flex-col gap-y-6">
				<div
					onClick={() => navigate(-1)}
					className="lg:flex grid grid-cols-3 cursor-pointer lg:gap-x-2.5 items-center">
					<ChevronLeftIcon className="h-4 w-4 stroke-primary" />
					<p className="text-primary text-center whitespace-nowrap font-semibold">
						{t(tKey('pastAppointments'))}
					</p>
					<div />
				</div>
				<div className="flex flex-col lg:flex-row max-lg:gap-y-6 lg:gap-x-[26px]">
					<div className="flex flex-col gap-y-6  basis-[70%] gap-x-6">
						<div className="p-6 w-full flex flex-col gap-y-3 border border-[#D3E3F1] rounded-xl appointment-card-shadow">
							<div className="flex justify-between items-start">
								<div className="flex gap-x-3">
									<img
										src={appointment?.id_company.logo_url}
										alt="company-logo"
										className="w-[76px] h-[76px] object-cover rounded-lg"
									/>
									<div className="max-lg:hidden flex flex-col gap-y-1">
										<h3 className="text-primary font-bold">{appointment?.company_name}</h3>
										<p className="text-sm text-secondary">
											<span className="font-bold text-primary">ID: </span>
											{appointment?.appointmentNumber.toString().padStart(7, '0')}
										</p>
									</div>
								</div>
								<div
									className={clsx(
										'flex gap-x-1 items-center w-fit justify-between rounded-full py-1 px-4 text-[#FFF]',
										{
											'bg-[#2EEBE2]': appointment?.status === AppointmentStatus.CONFIRMED,
											'bg-[#26B6A6]': appointment?.status === AppointmentStatus.COMPLETED,
											'bg-[#F84C6B]': appointment?.status === AppointmentStatus.CANCELLED,
											'bg-blue-500': appointment?.status === AppointmentStatus.CHECKIN,
											'bg-[#F5B715]': appointment?.status === AppointmentStatus.PENDING,
											'bg-orange-500': appointment?.status === AppointmentStatus.PENDENT
										}
									)}>
									<span className="max-lg:text-sm">
										{mappedStatuses[appointment?.status as AppointmentStatus]}
									</span>
									<CheckIcon className="w-4 h-4 shrink-0" />
								</div>
							</div>

							<div className="lg:hidden flex flex-col gap-y-1">
								<h3 className="text-primary font-bold">{appointment?.company_name}</h3>
								<p className="text-sm text-secondary">
									<span className="font-bold text-primary">ID: </span>
									{appointment?.appointmentNumber.toString().padStart(7, '0')}
								</p>
							</div>

							<div className="w-full h-1 border-b border-dashed border-[#EEE]" />
							<div className="flex gap-y-4 flex-wrap justify-between items-center">
								<div className="flex gap-x-2 lg:gap-x-4 items-center">
									{appointment?.results && (
										<>
											<p className="text-primary font-bold text-sm whitespace-nowrap">
												{t(tKey('treatmentBy'))}
											</p>
											<p className="text-secondary whitespace-nowrap max-lg:text-sm">
												{appointment?.results?.Mitarbeiter?.value}
											</p>
										</>
									)}
									<p className="px-3 max-sm:hidden py-1 bg-[#d3e3f180] max-lg:text-sm rounded-full text-secondary">
										{appointment?.service_name}
									</p>
								</div>
								<div className="sm:hidden w-full -mt-2">
									<p className="px-3  py-1 bg-[#d3e3f180] w-fit max-lg:text-sm rounded-full text-secondary">
										{appointment?.service_name}
									</p>
								</div>
								<div className="flex gap-x-3 lg:gap-x-4 items-center">
									<div className="flex gap-x-2">
										<svg
											xmlns="http://www.w3.org/2000/svg"
											width={isMobile ? '18' : '22'}
											height={isMobile ? '19' : '23'}
											viewBox="0 0 22 23"
											className="shrink-0"
											fill="none">
											<path
												d="M13.6442 17.172C13.1083 17.172 12.6511 16.9828 12.2727 16.6044C11.8943 16.2259 11.7051 15.7688 11.7051 15.2329C11.7051 14.697 11.8943 14.2398 12.2727 13.8614C12.6511 13.483 13.1083 13.2938 13.6442 13.2938C14.1801 13.2938 14.6372 13.483 15.0157 13.8614C15.3941 14.2398 15.5833 14.697 15.5833 15.2329C15.5833 15.7688 15.3941 16.2259 15.0157 16.6044C14.6372 16.9828 14.1801 17.172 13.6442 17.172ZM5.14739 19.922C4.72549 19.922 4.37322 19.7807 4.09058 19.498C3.80795 19.2154 3.66663 18.8631 3.66663 18.4412V6.73609C3.66663 6.31419 3.80795 5.96192 4.09058 5.67929C4.37322 5.39665 4.72549 5.25533 5.14739 5.25533H6.76918V3.21045H7.75636V5.25533H14.3141V3.21045H15.2307V5.25533H16.8525C17.2744 5.25533 17.6267 5.39665 17.9093 5.67929C18.192 5.96192 18.3333 6.31419 18.3333 6.73609V18.4412C18.3333 18.8631 18.192 19.2154 17.9093 19.498C17.6267 19.7807 17.2744 19.922 16.8525 19.922H5.14739ZM5.14739 19.0053H16.8525C16.9935 19.0053 17.1228 18.9466 17.2403 18.8291C17.3579 18.7115 17.4166 18.5822 17.4166 18.4412V10.4028H4.58329V18.4412C4.58329 18.5822 4.64205 18.7115 4.75957 18.8291C4.8771 18.9466 5.00637 19.0053 5.14739 19.0053ZM4.58329 9.48609H17.4166V6.73609C17.4166 6.59507 17.3579 6.4658 17.2403 6.34827C17.1228 6.23075 16.9935 6.17199 16.8525 6.17199H5.14739C5.00637 6.17199 4.8771 6.23075 4.75957 6.34827C4.64205 6.4658 4.58329 6.59507 4.58329 6.73609V9.48609Z"
												fill="#001E00"
											/>
										</svg>
										<p className="text-secondary whitespace-nowrap max-lg:text-xs">
											{DateTime.fromMillis(Number(appointment?.from))
												.setLocale(appLanguage)
												.toFormat('dd. LLLL yyyy')}
										</p>
									</div>
									<div className="flex gap-x-2">
										<svg
											xmlns="http://www.w3.org/2000/svg"
											width={isMobile ? '16' : '20'}
											height={isMobile ? '18' : '21'}
											viewBox="0 0 20 21"
											className="shrink-0"
											fill="none">
											<path
												d="M9.99935 18.8327C14.6017 18.8327 18.3327 15.1017 18.3327 10.4993C18.3327 5.89698 14.6017 2.16602 9.99935 2.16602C5.39698 2.16602 1.66602 5.89698 1.66602 10.4993C1.66602 15.1017 5.39698 18.8327 9.99935 18.8327Z"
												stroke="#001E00"
												strokeLinecap="round"
												strokeLinejoin="round"
											/>
											<path
												d="M10 5.5V10.5L13.3333 12.1667"
												stroke="#001E00"
												strokeLinecap="round"
												strokeLinejoin="round"
											/>
										</svg>
										<p className="text-secondary max-lg:text-xs whitespace-nowrap">
											{getTime(Number(appointment?.from))} - {getTime(Number(appointment?.to))}
										</p>
									</div>
									<div className="max-lg:hidden p-3 rounded-lg bg-[#D3E3F166] whitespace-nowrap font-domine font-bold text-primary text-sm">
										{appointment && getServiceDisplayPrice(appointment)}
									</div>
								</div>
							</div>
							<div className="flex items-center gap-x-2">
								<h3 className="text-primary font-bold text-sm">
									{t('appointment.paymentMethod')}:
								</h3>
								<p className="text-secondary">
									{appointment?.payment_mode === 'onsite'
										? t('appointment.onsite')
										: t('appointment.online')}
								</p>
							</div>
							<div className="flex flex-col gap-y-2">
								<h3 className="text-primary font-bold text-sm max-lg:mt-2">
									{t('companyDetails.contactDetails')}
								</h3>
								<div className="grid max-lg:gap-y-2 grid-cols-1 lg:grid-cols-3">
									<div className="flex gap-x-2 items-center">
										<svg
											xmlns="http://www.w3.org/2000/svg"
											width="18"
											height="19"
											viewBox="0 0 18 19"
											className="shrink-0"
											fill="none">
											<path
												d="M14.5802 15.875C13.1668 15.875 11.7469 15.5464 10.3204 14.8891C8.89397 14.2319 7.58341 13.3048 6.38871 12.1077C5.19399 10.9105 4.26803 9.59998 3.61082 8.17595C2.95361 6.75191 2.625 5.33317 2.625 3.91972C2.625 3.69266 2.7 3.50344 2.85 3.35206C3 3.20069 3.1875 3.125 3.4125 3.125H5.85862C6.04805 3.125 6.21512 3.18678 6.35983 3.31034C6.50454 3.43391 6.59661 3.58655 6.63602 3.76828L7.06582 5.97498C7.09564 6.17979 7.08939 6.35576 7.04708 6.50287C7.00478 6.64998 6.92881 6.77354 6.81919 6.87354L5.08699 8.55959C5.36584 9.07017 5.68435 9.5531 6.04253 10.0084C6.4007 10.4637 6.78844 10.8986 7.20574 11.313C7.61729 11.7245 8.05479 12.1067 8.51826 12.4596C8.98172 12.8125 9.4822 13.1409 10.0197 13.4447L11.7029 11.7471C11.8202 11.625 11.9623 11.5394 12.1291 11.4904C12.2959 11.4414 12.4692 11.4293 12.649 11.4543L14.7317 11.8784C14.9211 11.9284 15.0757 12.025 15.1954 12.1683C15.3151 12.3115 15.375 12.474 15.375 12.6558V15.0875C15.375 15.3125 15.2993 15.5 15.1479 15.65C14.9965 15.8 14.8073 15.875 14.5802 15.875ZM4.55479 7.49519L5.89326 6.21442C5.91729 6.19518 5.93292 6.16874 5.94013 6.13509C5.94734 6.10143 5.94614 6.07018 5.93653 6.04134L5.61056 4.36537C5.60095 4.32691 5.58413 4.29806 5.56009 4.27884C5.53605 4.2596 5.5048 4.24998 5.46634 4.24998H3.86248C3.83364 4.24998 3.80961 4.2596 3.79037 4.27884C3.77113 4.29806 3.76151 4.3221 3.76151 4.35095C3.79998 4.86345 3.88387 5.38413 4.01319 5.91298C4.14253 6.44183 4.32306 6.96923 4.55479 7.49519ZM11.0798 13.9769C11.5769 14.2086 12.0954 14.3858 12.6353 14.5084C13.1752 14.631 13.6798 14.7038 14.149 14.7269C14.1779 14.7269 14.2019 14.7173 14.2211 14.6981C14.2404 14.6788 14.25 14.6548 14.25 14.6259V13.0481C14.25 13.0096 14.2404 12.9783 14.2211 12.9543C14.2019 12.9303 14.1731 12.9134 14.1346 12.9038L12.5596 12.5836C12.5308 12.574 12.5055 12.5728 12.4839 12.58C12.4622 12.5872 12.4394 12.6029 12.4154 12.6269L11.0798 13.9769Z"
												fill="#5964D3"
											/>
										</svg>
										<p className="text-secondary">{appointment?.id_company.phone}</p>
									</div>
									<div className="flex gap-x-2 items-center lg:justify-center">
										<svg
											xmlns="http://www.w3.org/2000/svg"
											width="19"
											height="19"
											viewBox="0 0 19 19"
											className="shrink-0"
											fill="none">
											<path
												d="M3.73078 15.125C3.35193 15.125 3.03125 14.9937 2.76875 14.7312C2.50625 14.4687 2.375 14.148 2.375 13.7692V5.23078C2.375 4.85193 2.50625 4.53125 2.76875 4.26875C3.03125 4.00625 3.35193 3.875 3.73078 3.875H15.2692C15.648 3.875 15.9687 4.00625 16.2312 4.26875C16.4937 4.53125 16.625 4.85193 16.625 5.23078V13.7692C16.625 14.148 16.4937 14.4687 16.2312 14.7312C15.9687 14.9937 15.648 15.125 15.2692 15.125H3.73078ZM9.49998 9.91822L3.49998 6.08169V13.7692C3.49998 13.8365 3.52162 13.8918 3.56489 13.9351C3.60817 13.9783 3.66346 14 3.73078 14H15.2692C15.3365 14 15.3918 13.9783 15.4351 13.9351C15.4783 13.8918 15.5 13.8365 15.5 13.7692V6.08169L9.49998 9.91822ZM9.49998 8.74998L15.3846 4.99998H3.61537L9.49998 8.74998ZM3.49998 6.08169V4.99998V13.7692C3.49998 13.8365 3.52162 13.8918 3.56489 13.9351C3.60817 13.9783 3.66346 14 3.73078 14H3.49998V6.08169Z"
												fill="#5964D3"
											/>
										</svg>
										<p className="text-secondary">{appointment?.id_company.email}</p>
									</div>
									<div className="flex text-right gap-x-2 items-center lg:justify-end">
										<svg
											xmlns="http://www.w3.org/2000/svg"
											width="18"
											height="19"
											viewBox="0 0 18 19"
											className="shrink-0"
											fill="none">
											<path
												d="M9.00124 16.625C8.01579 16.625 7.08951 16.438 6.22241 16.064C5.3553 15.69 4.60104 15.1824 3.95963 14.5413C3.3182 13.9001 2.81041 13.1462 2.43624 12.2795C2.06208 11.4128 1.875 10.4867 1.875 9.50124C1.875 8.51579 2.062 7.58951 2.436 6.72241C2.81 5.8553 3.31756 5.10104 3.95869 4.45963C4.59983 3.8182 5.35376 3.31041 6.22048 2.93624C7.08719 2.56208 8.01328 2.375 8.99873 2.375C9.98418 2.375 10.9105 2.562 11.7776 2.936C12.6447 3.31 13.3989 3.81756 14.0403 4.45869C14.6818 5.09983 15.1896 5.85376 15.5637 6.72048C15.9379 7.58719 16.125 8.51328 16.125 9.49873C16.125 10.4842 15.938 11.4104 15.564 12.2775C15.19 13.1447 14.6824 13.8989 14.0413 14.5403C13.4001 15.1818 12.6462 15.6896 11.7795 16.0637C10.9128 16.4379 9.98669 16.625 9.00124 16.625ZM8.24998 15.4625V14C7.83748 14 7.48436 13.8531 7.19061 13.5594C6.89686 13.2656 6.74998 12.9125 6.74998 12.5V11.75L3.14998 8.14998C3.11248 8.37498 3.07811 8.59998 3.04686 8.82498C3.01561 9.04998 2.99998 9.27498 2.99998 9.49998C2.99998 11.0125 3.49686 12.3375 4.49061 13.475C5.48436 14.6125 6.73748 15.275 8.24998 15.4625ZM13.425 13.55C13.675 13.275 13.9 12.9781 14.1 12.6594C14.3 12.3406 14.4656 12.0094 14.5969 11.6656C14.7281 11.3219 14.8281 10.9687 14.8969 10.6062C14.9656 10.2437 15 9.87498 15 9.49998C15 8.27136 14.6606 7.14929 13.9817 6.13379C13.3029 5.11831 12.3923 4.38556 11.25 3.93556V4.24998C11.25 4.66248 11.1031 5.01561 10.8094 5.30936C10.5156 5.60311 10.1625 5.74998 9.74998 5.74998H8.24998V7.24998C8.24998 7.46248 8.17811 7.64061 8.03436 7.78436C7.89061 7.92811 7.71248 7.99998 7.49998 7.99998H5.99998V9.49998H10.5C10.7125 9.49998 10.8906 9.57186 11.0344 9.71561C11.1781 9.85936 11.25 10.0375 11.25 10.25V12.5H12C12.325 12.5 12.6187 12.5969 12.8812 12.7906C13.1437 12.9844 13.325 13.2375 13.425 13.55Z"
												fill="#5964D3"
											/>
										</svg>
										<p className="text-secondary">{appointment?.id_company.website}</p>
									</div>
								</div>
								<div className="flex gap-x-2">
									<svg
										xmlns="http://www.w3.org/2000/svg"
										width="18"
										height="18"
										viewBox="0 0 18 18"
										className="shrink-0"
										fill="none">
										<path
											d="M9.00069 8.89901C9.37388 8.89901 9.69292 8.76614 9.95782 8.50039C10.2227 8.23464 10.3552 7.91517 10.3552 7.54198C10.3552 7.16879 10.2223 6.84975 9.95655 6.58485C9.6908 6.31995 9.37133 6.1875 8.99814 6.1875C8.62495 6.1875 8.30591 6.32037 8.04101 6.58612C7.77611 6.85187 7.64366 7.17134 7.64366 7.54453C7.64366 7.91772 7.77654 8.23676 8.04229 8.50166C8.30804 8.76656 8.6275 8.89901 9.00069 8.89901ZM8.99942 14.6351C10.4667 13.3216 11.5896 12.0618 12.3679 10.8555C13.1463 9.64927 13.5355 8.59277 13.5355 7.68604C13.5355 6.31874 13.1011 5.1947 12.2323 4.31393C11.3636 3.43315 10.286 2.99276 8.99942 2.99276C7.71288 2.99276 6.63524 3.43315 5.76649 4.31393C4.89774 5.1947 4.46336 6.31874 4.46336 7.68604C4.46336 8.59277 4.85254 9.64927 5.6309 10.8555C6.40928 12.0618 7.53212 13.3216 8.99942 14.6351ZM8.99942 16.1322C7.11193 14.4966 5.69655 12.9745 4.75327 11.5658C3.81001 10.1572 3.33838 8.86392 3.33838 7.68604C3.33838 5.95529 3.89824 4.55409 5.01795 3.48246C6.13765 2.41082 7.4648 1.875 8.99942 1.875C10.534 1.875 11.8612 2.41082 12.9809 3.48246C14.1006 4.55409 14.6605 5.95529 14.6605 7.68604C14.6605 8.86392 14.1888 10.1572 13.2456 11.5658C12.3023 12.9745 10.8869 14.4966 8.99942 16.1322Z"
											fill="#5964D3"
										/>
									</svg>
									<p className="text-secondary">{`${appointment?.id_company.address} ${appointment?.id_company.address_no}, ${appointment?.id_company.zip} ${appointment?.id_company.city}`}</p>
								</div>
							</div>
						</div>

						<div className="flex flex-col rounded-xl border border-[#D3E3F1] appointment-card-shadow">
							<div className="py-3 px-6 bg-[#D3E3F166] flex gap-x-2.5">
								<svg
									xmlns="http://www.w3.org/2000/svg"
									width="24"
									height="25"
									viewBox="0 0 24 25"
									className="shrink-0"
									fill="none">
									<path
										d="M17.3731 22.0566L18.8692 20.5412L16.4423 18.1143L14.9269 19.6105C14.5782 19.9592 14.4039 20.3669 14.4039 20.8335C14.4039 21.3002 14.5782 21.7079 14.9269 22.0566C15.2756 22.4053 15.6833 22.5797 16.15 22.5797C16.6167 22.5797 17.0244 22.4053 17.3731 22.0566ZM19.5577 19.8528L21.0731 18.3566C21.4218 18.0079 21.5929 17.6002 21.5865 17.1335C21.5801 16.6669 21.4026 16.2592 21.0539 15.9105C20.7051 15.5746 20.3006 15.4034 19.8404 15.397C19.3801 15.3906 18.9756 15.5617 18.6269 15.9105L17.1308 17.4259L19.5577 19.8528ZM18.0673 22.7701C17.5276 23.3098 16.8853 23.5765 16.1404 23.5701C15.3955 23.5637 14.7532 23.297 14.2135 22.7701C13.6865 22.2303 13.4199 21.588 13.4135 20.8432C13.4071 20.0983 13.6737 19.456 14.2135 18.9162L17.9327 15.197C18.4596 14.6701 19.1019 14.4066 19.8596 14.4066C20.6173 14.4066 21.2596 14.6701 21.7866 15.197C22.3263 15.7367 22.5962 16.3791 22.5962 17.1239C22.5962 17.8688 22.3263 18.5111 21.7866 19.0509L18.0673 22.7701ZM5.61538 20.8682C5.16794 20.8682 4.78685 20.7108 4.4721 20.3961C4.15737 20.0813 4 19.7002 4 19.2528V6.48354C4 6.03611 4.15737 5.65501 4.4721 5.34026C4.78685 5.02553 5.16794 4.86816 5.61538 4.86816H10.3154C10.2244 4.3579 10.3465 3.897 10.6817 3.48546C11.017 3.07393 11.4564 2.86816 12 2.86816C12.5564 2.86816 13.0023 3.07393 13.3375 3.48546C13.6728 3.897 13.7885 4.3579 13.6846 4.86816H18.3846C18.8321 4.86816 19.2132 5.02553 19.5279 5.34026C19.8426 5.65501 20 6.03611 20 6.48354V11.6662C19.8333 11.647 19.6667 11.6438 19.5 11.6566C19.3333 11.6695 19.1667 11.688 19 11.7124V6.48354C19 6.30406 18.9423 6.15662 18.8269 6.04124C18.7115 5.92586 18.5641 5.86816 18.3846 5.86816H5.61538C5.43589 5.86816 5.28846 5.92586 5.17308 6.04124C5.05769 6.15662 5 6.30406 5 6.48354V19.2528C5 19.4323 5.05769 19.5797 5.17308 19.6951C5.28846 19.8105 5.43589 19.8682 5.61538 19.8682H10.7481C10.7109 20.0348 10.6859 20.2015 10.6731 20.3682C10.6603 20.5348 10.6635 20.7015 10.6827 20.8682H5.61538ZM12 5.31046C12.2167 5.31046 12.3958 5.23963 12.5375 5.09796C12.6792 4.9563 12.75 4.77713 12.75 4.56046C12.75 4.3438 12.6792 4.16463 12.5375 4.02296C12.3958 3.8813 12.2167 3.81046 12 3.81046C11.7833 3.81046 11.6042 3.8813 11.4625 4.02296C11.3208 4.16463 11.25 4.3438 11.25 4.56046C11.25 4.77713 11.3208 4.9563 11.4625 5.09796C11.6042 5.23963 11.7833 5.31046 12 5.31046ZM7.5 9.59894V8.59894H16.5V9.59894H7.5ZM7.5 13.3682V12.3682H16.5V12.7759C16.4051 12.8464 16.3176 12.9166 16.2375 12.9864C16.1574 13.0563 16.0699 13.1387 15.975 13.2335L15.8404 13.3682H7.5ZM7.5 17.1374V16.1374H13.0712L12.7885 16.4201C12.668 16.5406 12.5503 16.6602 12.4356 16.7787C12.3208 16.8973 12.209 17.0169 12.1 17.1374H7.5Z"
										fill="#001E00"
									/>
								</svg>

								<h3 className="text-primary font-domine font-bold">{t(tKey('notes'))}</h3>
								<div className="px-2 rounded-full bg-white text-primary font-bold">
									{notes?.length ?? 0}
								</div>
							</div>
							<ol className="p-6 divide-y-2 list-decimal flex flex-col gap-y-4">
								{notes && notes?.length > 0 ? (
									notes?.map((data, index) => (
										<div key={data._id} className="flex flex-col gap-y-2 px-6">
											<li
												dangerouslySetInnerHTML={{ __html: data.note }}
												className="text-secondary notes"
											/>

											<div className="flex justify-between items-center gap-x-2.5 text-xs text-secondary">
												{data.createdBy && (
													<p className="italic">
														{data.createdBy?.fname + ' ' + data.createdBy?.lname}
													</p>
												)}
												<div className="flex items-center gap-x-2.5">
													<p>{DateTime.fromMillis(data.created).toFormat('MMM dd,yyyy')}</p>
													<svg
														xmlns="http://www.w3.org/2000/svg"
														width="4"
														height="5"
														viewBox="0 0 4 5"
														className="shrink-0"
														fill="none">
														<circle cx="2" cy="2.86816" r="2" fill="#D3E3F1" />
													</svg>
													<p>{DateTime.fromMillis(data.created).toFormat('HH:mm')}</p>
												</div>
											</div>
										</div>
									))
								) : (
									<p className="text-secondary">{t(tKey('noNotes'))}</p>
								)}
							</ol>
						</div>

						<div className="flex flex-col rounded-xl border border-[#D3E3F1] appointment-card-shadow">
							<div className="py-3 px-6 bg-[#D3E3F166] flex items-center gap-x-2.5">
								<svg
									width="24"
									height="24"
									viewBox="0 0 24 24"
									fill="none"
									xmlns="http://www.w3.org/2000/svg">
									<path
										d="M3.6498 14.35H10.3498V13.65H3.6498V14.35ZM3.6498 10.35H10.3498V9.65005H3.6498V10.35ZM1.7998 17.7C1.36647 17.7 1.00814 17.5584 0.724805 17.275C0.441471 16.9917 0.299805 16.6334 0.299805 16.2V1.80005C0.299805 1.36672 0.441471 1.00838 0.724805 0.725049C1.00814 0.441716 1.36647 0.300049 1.7998 0.300049H9.64981L13.6998 4.35005V16.2C13.6998 16.6334 13.5581 16.9917 13.2748 17.275C12.9915 17.5584 12.6331 17.7 12.1998 17.7H1.7998ZM9.2998 4.70005V1.00005H1.7998C1.5998 1.00005 1.41647 1.08338 1.2498 1.25005C1.08314 1.41672 0.999805 1.60005 0.999805 1.80005V16.2C0.999805 16.4 1.08314 16.5834 1.2498 16.75C1.41647 16.9167 1.5998 17 1.7998 17H12.1998C12.3998 17 12.5831 16.9167 12.7498 16.75C12.9165 16.5834 12.9998 16.4 12.9998 16.2V4.70005H9.2998Z"
										fill="#001E00"
									/>
								</svg>
								<h3 className="text-primary font-domine font-bold">{t(tKey('documents'))}</h3>
							</div>
							<div className="p-6 flex flex-wrap gap-4">
								{documents?.totalCount && documents?.totalCount > 0 ? (
									documents.files.map(file => (
										<div
											key={file._id}
											className="px-3 py-3.5 w-full md:w-fit border border-[#26b6a64d] rounded-[10px] justify-between gap-x-10 flex items-center">
											<div className="flex flex-col gap-y-3">
												<h3 className="font-domine text-bold text-primary">{file.fileName}</h3>
												<p className="text-secondary">
													{file.createdBy.fname + ' ' + file.createdBy.lname}
												</p>
											</div>
											<Link target="__blank" download={file.fileName} to={file.fileURL}>
												<svg
													xmlns="http://www.w3.org/2000/svg"
													width="19"
													height="18"
													viewBox="0 0 19 18"
													fill="none">
													<path
														d="M16.4166 11.25V14.25C16.4166 14.6478 16.2586 15.0294 15.9773 15.3107C15.696 15.592 15.3145 15.75 14.9166 15.75H4.41663C4.0188 15.75 3.63727 15.592 3.35597 15.3107C3.07466 15.0294 2.91663 14.6478 2.91663 14.25V11.25"
														stroke="#5964D3"
														strokeLinecap="round"
														strokeLinejoin="round"
													/>
													<path
														d="M5.91663 7.5L9.66663 11.25L13.4166 7.5"
														stroke="#5964D3"
														strokeLinecap="round"
														strokeLinejoin="round"
													/>
													<path
														d="M9.66663 11.25V2.25"
														stroke="#5964D3"
														strokeLinecap="round"
														strokeLinejoin="round"
													/>
												</svg>
											</Link>
										</div>
									))
								) : (
									<p className="text-secondary">{t(tKey('noDocuments'))}</p>
								)}
							</div>
						</div>

						<div className="flex flex-col rounded-xl border border-[#D3E3F1] appointment-card-shadow">
							<div className="py-3 px-6 bg-[#D3E3F166] flex gap-x-2.5">
								<QuestionMarkCircleIcon className="h-5 w-5" />

								<h3 className="text-primary font-domine font-bold">{t(tKey('questions'))}</h3>
								<div className="px-2 rounded-full bg-white text-primary font-bold">
									{Object.values(appointment?.questions ?? {}).length ?? 0}
								</div>
							</div>
							{Object.values(appointment?.questions ?? {}).length > 0 ? (
								<table className="table-fixed">
									<thead>
										<tr>
											<th className="p-3 pl-6 text-left border-b border-gray-300">
												{t(tKey('questions'))}
											</th>
											<th className="p-3 text-left border-b border-gray-300">
												{t(tKey('answers'))}
											</th>
										</tr>
									</thead>
									{Object.entries(appointment?.questions ?? {})?.map(
										([question, answer], index) => (
											<tbody key={question}>
												<tr>
													<td
														className={clsx('p-2 pl-6 border-b border-gray-200', {
															'pb-4':
																index === Object.values(appointment?.questions ?? {}).length - 1
														})}>
														{question}
													</td>
													<td
														className={clsx('p-2 border-b border-gray-200', {
															'pb-4':
																index === Object.values(appointment?.questions ?? {}).length - 1
														})}>
														{answer.value}
													</td>
												</tr>
											</tbody>
										)
									)}
								</table>
							) : (
								<p className="text-secondary p-6">{t(tKey('noQuestions'))}</p>
							)}
						</div>
					</div>

					<div className="flex max-lg:hidden flex-col gap-y-6 basis-[30%]">
						<div className="flex flex-col rounded-xl border border-[#D3E3F1] appointment-card-shadow">
							<div className="py-3 px-6 bg-[#D3E3F166] flex gap-x-2.5">
								<svg
									xmlns="http://www.w3.org/2000/svg"
									width="24"
									height="24"
									viewBox="0 0 24 24"
									className="shrink-0"
									fill="none">
									<path
										d="M12 9.65383C11.175 9.65383 10.4688 9.36008 9.88125 8.77258C9.29375 8.18508 9 7.47883 9 6.65383C9 5.82883 9.29375 5.12258 9.88125 4.53508C10.4688 3.94757 11.175 3.65381 12 3.65381C12.825 3.65381 13.5312 3.94757 14.1188 4.53508C14.7063 5.12258 15 5.82883 15 6.65383C15 7.47883 14.7063 8.18508 14.1188 8.77258C13.5312 9.36008 12.825 9.65383 12 9.65383ZM12 8.65383C12.55 8.65383 13.0208 8.458 13.4125 8.06633C13.8042 7.67467 14 7.20383 14 6.65383C14 6.10383 13.8042 5.633 13.4125 5.24133C13.0208 4.84967 12.55 4.65383 12 4.65383C11.45 4.65383 10.9792 4.84967 10.5875 5.24133C10.1958 5.633 10 6.10383 10 6.65383C10 7.20383 10.1958 7.67467 10.5875 8.06633C10.9792 8.458 11.45 8.65383 12 8.65383ZM5 19.9615V14.8596C5 14.4468 5.11783 14.0604 5.35348 13.7006C5.58914 13.3407 5.91491 13.0597 6.33078 12.8577C7.16794 12.45 8.07595 12.1218 9.0548 11.8731C10.0336 11.6243 11.0154 11.5 12 11.5C12.9846 11.5 13.9663 11.6243 14.9452 11.8731C15.924 12.1218 16.8321 12.45 17.6692 12.8577C18.0851 13.0597 18.4109 13.3407 18.6465 13.7006C18.8822 14.0604 19 14.4472 19 14.8608V18.3462C19 18.8064 18.8458 19.1907 18.5375 19.499C18.2292 19.8074 17.8449 19.9615 17.3846 19.9615H10.25C9.66282 19.9615 9.17307 19.7654 8.78077 19.3731C8.38846 18.9808 8.1923 18.491 8.1923 17.9038C8.1923 17.3166 8.38846 16.8269 8.78077 16.4346C9.17307 16.0423 9.66282 15.8461 10.25 15.8461H13.325L14.8173 12.8731C14.3686 12.7423 13.8859 12.6474 13.3692 12.5885C12.8526 12.5295 12.3962 12.5 12 12.5C11.0436 12.5 10.1276 12.6138 9.25192 12.8413C8.37627 13.0689 7.56345 13.3667 6.81345 13.7346C6.55705 13.8564 6.35737 14.0189 6.21442 14.2221C6.07147 14.4253 6 14.6378 6 14.8596V19.9615H5ZM10.25 18.9615H11.7962L12.8423 16.8462H10.25C9.96025 16.8462 9.71153 16.95 9.50385 17.1577C9.29615 17.3654 9.1923 17.6141 9.1923 17.9038C9.1923 18.1936 9.29615 18.4423 9.50385 18.65C9.71153 18.8577 9.96025 18.9615 10.25 18.9615ZM12.9 18.9615H17.3846C17.5641 18.9615 17.7115 18.9038 17.8269 18.7885C17.9423 18.6731 18 18.5256 18 18.3462V14.8596C18 14.6378 17.9221 14.4253 17.7663 14.2221C17.6106 14.0189 17.4192 13.8564 17.1923 13.7346C16.9795 13.6218 16.7532 13.5176 16.5135 13.4221C16.2737 13.3266 16.0333 13.2352 15.7923 13.1481L12.9 18.9615Z"
										fill="#001E00"
									/>
								</svg>
								<h3 className="text-primary font-domine font-bold">
									{t(tKey('patientInformation'))}
								</h3>
							</div>
							<div className="p-6 flex flex-col gap-y-4">
								<div className="flex items-center gap-x-3.5">
									<img
										src={user.profile_url === 'crm' ? ProfilePhotoIcon : user.profile_url}
										className="w-[68px] h-[68px] rounded-full object-cover"
									/>
									<div className="flex flex-col gap-y-1">
										<h3 className="text-primary  font-domine font-bold">
											{user?.fname + ' ' + user?.lname}
										</h3>
										<p className="text-primary max-lg:text-sm">{user?.email}</p>
									</div>
								</div>
								<div className="flex flex-col gap-y-2">
									{user?.insuranceNumber && (
										<div className="flex gap-x-3.5">
											<p className="text-primary font-bold text-sm whitespace-nowrap">
												{t(tKey('insuranceNo'))}
											</p>
											<p className="text-secondary text-sm">{user?.insuranceNumber}</p>
										</div>
									)}
									{DateTime.fromMillis(Number(user?.birthDate)).isValid && (
										<div className="flex gap-x-3.5">
											<p className="text-primary font-bold text-sm">{t(tKey('birthday'))}:</p>
											<p className="text-secondary text-sm">
												{DateTime.fromMillis(Number(user?.birthDate))
													.setLocale(appLanguage)
													.toFormat('dd. LLLL yyyy')}
											</p>
										</div>
									)}
									<div className="flex gap-x-3.5">
										<p className="text-primary font-bold text-sm">{t(tKey('gender'))}:</p>
										<p className="text-secondary text-sm capitalize">
											{user?.gender === 'male' ? t(tKey('male')) : t(tKey('females'))}
										</p>
									</div>
								</div>
								<div className="border-b h-1 w-full border-dashed border-[#EEE]" />
								<div className="flex items-center gap-x-2">
									<svg
										xmlns="http://www.w3.org/2000/svg"
										width="18"
										height="19"
										viewBox="0 0 18 19"
										className="shrink-0"
										fill="none">
										<path
											d="M14.5802 15.7436C13.1668 15.7436 11.7469 15.415 10.3204 14.7578C8.89397 14.1006 7.58341 13.1734 6.38871 11.9763C5.19399 10.7792 4.26803 9.46863 3.61082 8.0446C2.95361 6.62057 2.625 5.20182 2.625 3.78837C2.625 3.56131 2.7 3.37209 2.85 3.22072C3 3.06934 3.1875 2.99365 3.4125 2.99365H5.85862C6.04805 2.99365 6.21512 3.05543 6.35983 3.179C6.50454 3.30256 6.59661 3.4552 6.63602 3.63693L7.06582 5.84363C7.09564 6.04845 7.08939 6.22441 7.04708 6.37152C7.00478 6.51863 6.92881 6.64219 6.81919 6.74219L5.08699 8.42825C5.36584 8.93882 5.68435 9.42175 6.04253 9.87704C6.4007 10.3323 6.78844 10.7672 7.20574 11.1816C7.61729 11.5932 8.05479 11.9754 8.51826 12.3283C8.98172 12.6812 9.4822 13.0095 10.0197 13.3134L11.7029 11.6158C11.8202 11.4937 11.9623 11.4081 12.1291 11.359C12.2959 11.31 12.4692 11.298 12.649 11.323L14.7317 11.747C14.9211 11.797 15.0757 11.8936 15.1954 12.0369C15.3151 12.1802 15.375 12.3427 15.375 12.5244V14.9561C15.375 15.1811 15.2993 15.3686 15.1479 15.5186C14.9965 15.6686 14.8073 15.7436 14.5802 15.7436ZM4.55479 7.36385L5.89326 6.08307C5.91729 6.06383 5.93292 6.03739 5.94013 6.00374C5.94734 5.97008 5.94614 5.93883 5.93653 5.90999L5.61056 4.23402C5.60095 4.19556 5.58413 4.16672 5.56009 4.14749C5.53605 4.12825 5.5048 4.11863 5.46634 4.11863H3.86248C3.83364 4.11863 3.80961 4.12825 3.79037 4.14749C3.77113 4.16672 3.76151 4.19075 3.76151 4.2196C3.79998 4.7321 3.88387 5.25278 4.01319 5.78163C4.14253 6.31048 4.32306 6.83788 4.55479 7.36385ZM11.0798 13.8456C11.5769 14.0773 12.0954 14.2545 12.6353 14.3771C13.1752 14.4996 13.6798 14.5725 14.149 14.5956C14.1779 14.5956 14.2019 14.5859 14.2211 14.5667C14.2404 14.5475 14.25 14.5234 14.25 14.4946V12.9167C14.25 12.8783 14.2404 12.847 14.2211 12.8229C14.2019 12.7989 14.1731 12.7821 14.1346 12.7725L12.5596 12.4523C12.5308 12.4427 12.5055 12.4415 12.4839 12.4487C12.4622 12.4559 12.4394 12.4715 12.4154 12.4956L11.0798 13.8456Z"
											fill="#001E00"
										/>
									</svg>
									<p className="text-secondary">{user?.phone}</p>
								</div>
								{user?.address && (
									<div className="flex items-center gap-x-2">
										<svg
											xmlns="http://www.w3.org/2000/svg"
											width="18"
											height="19"
											viewBox="0 0 18 19"
											className="shrink-0"
											fill="none">
											<path
												d="M9.00069 9.26766C9.37388 9.26766 9.69292 9.13479 9.95782 8.86904C10.2227 8.60329 10.3552 8.28382 10.3552 7.91063C10.3552 7.53745 10.2223 7.2184 9.95655 6.9535C9.6908 6.6886 9.37133 6.55615 8.99814 6.55615C8.62495 6.55615 8.30591 6.68903 8.04101 6.95478C7.77611 7.22053 7.64366 7.54 7.64366 7.91318C7.64366 8.28637 7.77654 8.60541 8.04229 8.87032C8.30804 9.13521 8.6275 9.26766 9.00069 9.26766ZM8.99942 15.0037C10.4667 13.6903 11.5896 12.4304 12.3679 11.2242C13.1463 10.0179 13.5355 8.96143 13.5355 8.05469C13.5355 6.68739 13.1011 5.56335 12.2323 4.68258C11.3636 3.8018 10.286 3.36142 8.99942 3.36142C7.71288 3.36142 6.63524 3.8018 5.76649 4.68258C4.89774 5.56335 4.46336 6.68739 4.46336 8.05469C4.46336 8.96143 4.85254 10.0179 5.6309 11.2242C6.40928 12.4304 7.53212 13.6903 8.99942 15.0037ZM8.99942 16.5008C7.11193 14.8652 5.69655 13.3431 4.75327 11.9345C3.81001 10.5258 3.33838 9.23258 3.33838 8.05469C3.33838 6.32394 3.89824 4.92275 5.01795 3.85111C6.13765 2.77947 7.4648 2.24365 8.99942 2.24365C10.534 2.24365 11.8612 2.77947 12.9809 3.85111C14.1006 4.92275 14.6605 6.32394 14.6605 8.05469C14.6605 9.23258 14.1888 10.5258 13.2456 11.9345C12.3023 13.3431 10.8869 14.8652 8.99942 16.5008Z"
												fill="#001E00"
											/>
										</svg>
										<p className="text-secondary">{`${user?.address} ${user?.streetNumber}, ${user?.zip} ${user?.country}`}</p>
									</div>
								)}
							</div>
						</div>
					</div>
				</div>
			</div>
		</AppLayout>
	)
}
