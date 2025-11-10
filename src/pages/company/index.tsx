import {
	Disclosure,
	DisclosureButton,
	DisclosurePanel,
	Tab,
	TabGroup,
	TabList
} from '@headlessui/react'
import {
	ChevronDownIcon,
	ChevronLeftIcon,
	ChevronRightIcon,
	ChevronUpIcon
} from '@heroicons/react/20/solid'
import { HeartIcon, ClockIcon as SmallClockIcon, XMarkIcon } from '@heroicons/react/24/outline'
import { MapPinIcon, StarIcon } from '@heroicons/react/24/solid'
import { ReactComponent as PinkEllipseIcon } from 'assets/svgs/pink-ellipse.svg'
import React, { useEffect, useMemo, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { FaRegStar, FaStar, FaStarHalfAlt } from 'react-icons/fa'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { toast } from 'react-toastify'

import clsx from 'clsx'
import throttle from 'lodash.throttle'
import { DateTime } from 'luxon'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import { Autoplay, Navigation, Pagination } from 'swiper/modules'
import { Swiper, SwiperClass, SwiperSlide } from 'swiper/react'
import { Drawer } from 'vaul'

import {
	ClockIcon,
	InfoCircleIcon,
	NavigationIcon,
	OutlineGlobeIcon,
	OutlineMailIcon,
	OutlinePhoneIcon,
	ProfilePhotoIcon,
	SliderLeftArrow,
	SliderRightArrow,
	SocialFacebookIcon,
	SocialInstagramIcon,
	SocialTwitterIcon,
	SocialYoutubeIcon
} from 'assets/icons'
import { ReactComponent as AttachmentIcon } from 'assets/svgs/attachment.svg'
import { ReactComponent as ShareCompanyIcon } from 'assets/svgs/share.svg'
import { Spinner } from 'components/animations/spinner'
import { Footer } from 'components/app/footer'
import { AppLayout } from 'components/app/layout'
import { Modal } from 'components/app/modal'
import { Language } from 'constants/constants'
import { useAppDispatch, useAppSelector } from 'hooks'
import useIsLargeScreen from 'hooks/useIsLargeScreen'
import useIsMobile from 'hooks/useIsMobile'
import categoryService from 'services/category-service'
import companyService from 'services/company-service'
import reviewService from 'services/review-service'
import service from 'services/service'
import userService from 'services/user-service'
import { saveSelectedParameters } from 'slices/appointment'
import { getDuration, isOpen } from 'utils/date'
import { getAppLang, getTKey } from 'utils/language'
import { isEllipsisActive } from 'utils/string'
import AboutCompanySection from './about-company-section'
import ProvidersNearbySection from './provider-nearby-section'

export const CompanyDetails = () => {
	const params = useParams()
	const navigate = useNavigate()
	const isMobile = useIsMobile()
	const isLargeScreen = useIsLargeScreen()

	const aboutCompanyRef = useRef<HTMLDivElement>(null)
	const prevRef = useRef<HTMLDivElement>(null)
	const nextRef = useRef<HTMLDivElement>(null)
	const prevCategoryRef = useRef<HTMLDivElement>(null)
	const nextCategoryRef = useRef<HTMLDivElement>(null)
	const servicesRef = useRef<HTMLDivElement>(null)
	const aboutRef = useRef<HTMLDivElement>(null)
	const reviewsRef = useRef<HTMLDivElement>(null)
	const faqsRef = useRef<HTMLDivElement>(null)
	const photosRef = useRef<HTMLDivElement>(null)
	const categoriesRef = useRef<HTMLDivElement>(null)

	const auth = useAppSelector(state => state.auth)
	const dispatch = useAppDispatch()
	const { t } = useTranslation()
	const tKey = getTKey('companyDetails')
	const companyId = params.id

	const [company, setCompany] = useState<Company>()
	const [isPrevDisabled, setIsPrevDisabled] = useState(true)
	const [isNextDisabled, setIsNextDisabled] = useState(true)
	const [isPrevCategoryDisabled, setIsPrevCategoryDisabled] = useState(true)
	const [isNextCategoryDisabled, setIsNextCategoryDisabled] = useState(true)
	const [isLoading, setIsLoading] = useState(true)
	const [showAllReviews, setShowAllReviews] = useState(false)
	const [isEllipsisVisible, setIsEllipsisVisible] = useState(false)
	const [openShareModal, setOpenShareModal] = useState(false)
	const [favouriteCompanies, setFavouriteCompanies] = useState<Company[]>([])
	const [services, setServices] = useState<Service[]>([])
	const [companySchedule, setCompanySchedule] = useState<Schedule[]>([])
	const [selectedService, setSelectedService] = useState<Service | null>(null)
	const [categories, setCategories] = useState<CompanyCategory[]>([])
	const [selectedCategory, setSelectedCategory] = useState<string>('general')
	const [faqs, setFaqs] = useState<Faq[]>([])
	const [expanded, setExpanded] = useState(false)
	const [selectedImageIndex, setSelectedImageIndex] = useState<number>()
	const [showWeekSchedule, setShowWeekSchedule] = useState(false)
	const [reviews, setReviews] = useState<Review[]>([])
	const [forceRefresh, setForceRefresh] = useState(false)
	const [reviewData, setReviewData] = useState<Omit<ReviewForm, 'id_company'>>()
	const [showTabs, setShowTabs] = useState(false)
	const [visibleServices, setVisibleServices] = useState(5)
	const [expandedServices, setExpandedServices] = useState<{ [key: string]: boolean }>({})

	const tabOptions = [
		{ name: t(tKey('services')), value: servicesRef },
		{ name: t(tKey('about')), value: aboutRef },
		{ name: t(tKey('reviews')), value: reviewsRef },
		{ name: t(tKey('photos')), value: photosRef },
		...(faqs.length > 0 ? [{ name: 'FAQs', value: faqsRef }] : [])
	]

	useEffect(() => {
		if (auth.accessToken) {
			userService.getFavourites().then(res => setFavouriteCompanies(res))
		}
	}, [auth])

	const toggleFavourite = () => {
		userService
			.toggleFavourite(companyId as string)
			.then(res => {
				if (res.message === 'Company added to favorites') {
					toast.success(t('search.toasts.favouriteSuccess'))
				} else {
					toast.success(t('search.toasts.favouriteRemove'))
				}
				userService.getFavourites().then(res => setFavouriteCompanies(res))
			})
			.catch(err => toast.error(t('search.toasts.favouriteError')))
	}

	useEffect(() => {
		const handleScroll = throttle(() => {
			if (categoriesRef.current && isMobile) {
				const categoriesTop = categoriesRef.current.getBoundingClientRect().top
				setShowTabs(categoriesTop <= 0)
			}
		}, 500)

		window.addEventListener('scroll', handleScroll)
		return () => window.removeEventListener('scroll', handleScroll)
	}, [categoriesRef, isMobile])

	const handleTabClick = (sectionRef: React.RefObject<HTMLDivElement>) => {
		if (sectionRef) {
			const element = sectionRef.current
			if (element) {
				const offset = 80
				const elementPosition = element.getBoundingClientRect().top
				const offsetPosition = elementPosition + window.pageYOffset - offset
				window.scrollTo({
					top: offsetPosition,
					behavior: 'smooth'
				})
			}
		}
	}

	useEffect(() => {
		if (companyId) {
			Promise.all([
				companyService.getSchedule(companyId).then(res => setCompanySchedule(res)),
				companyService.getCompanyFaqs(companyId).then(res => setFaqs(res)),
				service
					.getCompanyServices(companyId)
					.then(res => setServices(res.filter(r => r.is_active === 'aktiv'))),
				categoryService
					.getCompanyCategories(companyId)
					.then(res => setCategories(res.filter(r => r.is_active === 'aktiv')))
			]).finally(() => setIsLoading(false))
		}
	}, [companyId])

	useEffect(() => {
		if (companyId) {
			companyService.getCompanyById(companyId).then(res => setCompany(res))
			reviewService.getReviewsByCompany(companyId).then(res => setReviews(res))
		}
	}, [forceRefresh, companyId])

	const mappedSchedule = useMemo(() => {
		let mappedScheduleByDays = [] as { [day: number]: Schedule }
		for (const schedule of companySchedule ?? []) {
			mappedScheduleByDays[schedule.day] = schedule
		}
		return mappedScheduleByDays
	}, [companySchedule])

	const appLanguage = getAppLang()

	const now = DateTime.local()
	const currentDay = now.setLocale(appLanguage).toFormat('ccc')

	const contactDetails = [
		{ icon: OutlinePhoneIcon, detail: company?.phone },
		{
			icon: OutlineGlobeIcon,
			detail: company?.website,
			link: `https://${company?.website}`
		},
		{
			icon: OutlineMailIcon,
			detail: company?.email,
			link: `mailto:${company?.email}`
		},
		{
			icon: InfoCircleIcon,
			link: `/company/${companyId}/agb`,
			detail: 'AGB'
		}
	]

	const socialIcons = [
		company?.facebook
			? {
				icon: SocialFacebookIcon,
				href: company.facebook,
				name: 'Facebook'
			}
			: null,
		company?.instagram
			? {
				icon: SocialInstagramIcon,
				href: company.instagram,
				name: 'Instagram'
			}
			: null,
		company?.twitter
			? {
				icon: SocialTwitterIcon,
				href: company.twitter,
				name: 'Twitter'
			}
			: null,
		company?.youtube
			? {
				icon: SocialYoutubeIcon,
				href: company.youtube,
				name: 'Youtube'
			}
			: null
	].filter(icon => icon !== null)

	const handleReviewSubmit = (event: React.FormEvent) => {
		event.preventDefault()
		if (!reviewData?.stars) return toast.warn(t(tKey('selectRating')))
		if (reviewData?.review && reviewData?.stars) {
			reviewService
				.createReview({ ...reviewData, id_company: companyId as string })
				.then(() => {
					toast.success(t(tKey('createReviewSuccess')))
					setForceRefresh(prev => !prev)
					setReviewData(undefined)
				})
				.catch(err => {
					if (err?.response?.data?.message) {
						toast.error(err)
					}
				})
		}
	}

	const handleShowMore = () => {
		setVisibleServices(prevCount => prevCount + 5)
	}

	const todayIndex = DateTime.now().weekday === 7 ? 0 : DateTime.now().weekday
	const todaySchedule = mappedSchedule[todayIndex]

	const isCompanyOpen =
		todaySchedule?.type !== 'Closed' &&
		(todaySchedule?.type === '24' ||
			(todaySchedule &&
				isOpen(DateTime.fromObject(todaySchedule.start), DateTime.fromObject(todaySchedule.end))))

	const days = [
		t(tKey('days.sunday')),
		t(tKey('days.monday')),
		t(tKey('days.tuesday')),
		t(tKey('days.wednesday')),
		t(tKey('days.thursday')),
		t(tKey('days.friday')),
		t(tKey('days.saturday'))
	]

	useEffect(() => {
		if (aboutCompanyRef?.current) {
			const checkEllipsis = isEllipsisActive(aboutCompanyRef.current)
			setIsEllipsisVisible(checkEllipsis)
		}
	}, [aboutCompanyRef, aboutCompanyRef?.current, company])

	const filteredServices = services?.filter(service =>
		selectedCategory === 'general' ? true : service.id_category === selectedCategory
	)

	const servicesToDisplay = filteredServices.slice(0, visibleServices)

	const toggleExpand = (id: string) => {
		setExpandedServices(prev => ({
			...prev,
			[id]: !prev[id]
		}))
	}

	if (isLoading) {
		return (
			<AppLayout renderHomeHeader={!auth.accessToken} renderDashboardHeader={!!auth.accessToken}>
				<div className="fixed top-1/2 -translate-y-1/2 h-full w-full left-1/2 -translate-x-1/2 bg-black bg-opacity-70 z-50">
					<div className="fixed top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2">
						<Spinner className=" h-8 w-8 mb-2" />
						<span className="whitespace-nowrap text-black -ml-9 text-xl animate-pulse">
							{t(tKey('pleaseWait'))}
						</span>
					</div>
				</div>
			</AppLayout>
		)
	}

	return (
		<AppLayout
			className={clsx('bg-cover bg-center bg-no-repeat', {
				'open-drawer': showTabs
			})}
			renderDashboardHeader={!!auth.accessToken}
			renderHomeHeader={!auth.accessToken}>
			{!!selectedService && (
				<Modal
					width={isMobile ? 'w-full' : 'w-[900px]'}
					isFullHeight
					className="lg:!rounded-[32px]"
					noPadding
					showCrossIcon={false}>
					<div className="bg-[#5964D333] flex items-center justify-between border-b border-[#F5F7FA] py-4 px-6">
						<h1 className="text-[#001E00] font-domine font-bold text-lg lg:text-xl">
							{t(tKey('serviceDetails'))}
						</h1>
						<XMarkIcon
							onClick={() => setSelectedService(null)}
							className="size-5 lg:size-6 text-[#001E00] cursor-pointer"
						/>
					</div>
					<div className="lg:py-6 lg:px-10 px-6 py-4 flex flex-col gap-8">
						<div className="flex flex-col gap-4 lg:gap-6">
							<div className="flex flex-col gap-2 lg:gap-3">
								<div className="flex items-center gap-[18px]">
									<h1 className="text-[#001E00] font-domine font-bold text-lg lg:text-xl">
										{selectedService.name}
									</h1>
									{selectedService.is_discount_active && selectedService.discountedPrice && (
										<div className="bg-green-200 backdrop-blur-sm border-[0.5px] border-white py-0.5 px-2.5 rounded-full">
											<p className="text-black text-sm">
												{selectedService.discount}% {t(tKey('off'))}
											</p>
										</div>
									)}
								</div>
								<p className="text-primary">{selectedService.description}</p>
							</div>
							<div className="flex items-center gap-2.5">
								<p className="text-primary font-domine">{t(tKey('duration'))}:</p>
								<p className="text-primary font-semibold lg:text-xl">
									{selectedService.duration} min
								</p>
							</div>
							<div className="flex items-center gap-2">
								<p
									className={clsx('text-[#5964D3] font-domine font-bold text-lg lg:text-2xl', {
										'line-through !text-black': selectedService.is_discount_active
									})}>
									CHF {selectedService.price?.toFixed(2)}
								</p>
								{selectedService.is_discount_active && (
									<p className="text-[#5964D3] font-domine font-bold text-lg lg:text-2xl">
										CHF {Number(selectedService.discountedPrice)?.toFixed(2)}
									</p>
								)}
							</div>
						</div>
						{company?.marketing === '1' && (
							<div className="flex justify-end">
								<button
									onClick={() => {
										navigate(`/create-appointment?id=${company?._id}`)
										const initialCategory = categories.find(
											category => selectedService.id_category === category._id
										) as CompanyCategory
										dispatch(
											saveSelectedParameters({
												service: selectedService,
												category: initialCategory
											})
										)
									}}
									className="bg-[#5964D3] border border-[#5964D3] text-white py-2.5 px-6 rounded-full font-semibold">
									{t(tKey('book'))}
								</button>
							</div>
						)}
					</div>
				</Modal>
			)}
			{openShareModal && (
				<Modal
					className="lg:!rounded-[32px]"
					noPadding
					isFullHeight
					showCrossIcon={false}
					width={isMobile ? 'w-full' : 'w-[460px]'}>
					<div className="bg-[#5964D333] flex items-center justify-between border-b border-[#F5F7FA] py-4 px-6">
						<h1 className="text-[#001E00] font-domine font-bold text-lg lg:text-xl">
							{t(tKey('shareThisPlace'))}
						</h1>
						<XMarkIcon
							onClick={() => setOpenShareModal(false)}
							className="size-5 lg:size-6 text-[#001E00] cursor-pointer"
						/>
					</div>
					<div className="lg:py-6 lg:px-8 px-6 py-4">
						{(company?.slider_url || company?.gallery[0]) && (
							<div className="relative">
								<img
									loading="lazy"
									style={{ boxShadow: '0px 4px 24px 0px #D3E3F1' }}
									src={company?.slider_url ?? company?.gallery[0]}
									className="border-[4px] w-full mx-auto border-[#5964D3] h-[170px] rounded-[32px] object-cover object-center"
									alt="styling-corner"
								/>
								<div className="absolute w-[121px] h-[71px] top-1 flex flex-col justify-center items-center gap-[5px] right-1 bg-black/50 rounded-tr-[26px] rounded-bl-[26px]">
									<StarIcon className="size-4 text-[#FFB400]" />
									<p className="text-white">{Number(company?.average_rating).toFixed(1)}</p>
								</div>
							</div>
						)}
					</div>
					<div className="lg:px-10 px-6 pb-4 lg:pb-6 flex flex-col gap-3">
						{socialIcons?.length > 0 ? (
							socialIcons?.map((socialIcon, index) => (
								<>
									<Link
										target="__blank"
										className="flex items-center pt-3 pb-6 border-b border-[#D3E3F1] justify-between"
										to={socialIcon?.href as string}
										key={socialIcon?.name}>
										<div className="flex items-center gap-2.5">
											<img
												loading="lazy"
												className="cursor-pointer shrink-0 h-[19px] w-[19px]"
												src={socialIcon?.icon}
											/>
											<p className="text-base text-black font-semibold">{socialIcon?.name}</p>
										</div>
										<ChevronRightIcon className="size-6 text-black" />
									</Link>
									{index === socialIcons.length - 1 && (
										<div
											onClick={() => {
												navigator.clipboard.writeText(window.location.href)
												toast.success(t(tKey('textCopied')))
											}}
											className="flex py-3 items-center cursor-pointer justify-between">
											<div className="flex items-center gap-2.5">
												<AttachmentIcon />
												<p className="text-base text-black font-semibold">{t(tKey('copyLink'))}</p>
											</div>
											<ChevronRightIcon className="size-6 text-black" />
										</div>
									)}
								</>
							))
						) : (
							<div
								onClick={() => {
									navigator.clipboard.writeText(window.location.href)
									toast.success(t(tKey('textCopied')))
								}}
								className="flex py-3 items-center cursor-pointer justify-between">
								<div className="flex items-center gap-2.5">
									<AttachmentIcon />
									<p className="text-base text-black font-semibold">{t(tKey('copyLink'))}</p>
								</div>
								<ChevronRightIcon className="size-6 text-black" />
							</div>
						)}
					</div>
				</Modal>
			)}
			{selectedImageIndex !== undefined && (
				<Modal
					noPadding
					isFullHeight
					className="lg:!rounded-[32px] pb-10"
					showCrossIcon={false}
					width={isMobile ? 'w-full' : 'w-[900px]'}>
					<div className="bg-[#5964D333] flex items-center justify-between border-b border-[#F5F7FA] py-4 px-6">
						<h1 className="text-[#001E00] font-domine font-bold text-lg lg:text-xl">
							{t(tKey('gallery'))}
						</h1>
						<XMarkIcon
							onClick={() => setSelectedImageIndex(undefined)}
							className="size-5 lg:size-6 text-[#001E00] cursor-pointer"
						/>
					</div>
					<Swiper
						slidesPerView={1}
						loop={false}
						initialSlide={selectedImageIndex}
						pagination={{ clickable: true }}
						modules={[Pagination, Navigation]}
						navigation={{
							prevEl: prevRef.current,
							nextEl: nextRef.current
						}}
						onBeforeInit={(swiper: SwiperClass) => {
							const params = swiper.params
							const navigation = params.navigation
							// @ts-ignore
							navigation.prevEl = prevRef.current
							// @ts-ignore
							navigation.nextEl = nextRef.current
						}}
						onSlideChange={(swiper: SwiperClass) => {
							setIsPrevDisabled(swiper.isBeginning)
							setIsNextDisabled(swiper.isEnd)
						}}
						onSwiper={(swiper: SwiperClass) => {
							const params = swiper.params
							const navigation = params.navigation
							// @ts-ignore
							navigation.prevEl = prevRef.current
							// @ts-ignore
							navigation.nextEl = nextRef.current
							swiper.navigation.init()
							swiper.navigation.update()
							setIsPrevDisabled(swiper.isBeginning)
							setIsNextDisabled(swiper.isEnd)
						}}
						className="max-lg:pb-4 max-lg:h-[400px] lg:py-12 lg:mx-12 custom-slider relative [&>div]:items-center">
						<div
							ref={prevRef}
							className={clsx(
								'absolute max-lg:hidden size-10 left-0 top-1/2 transform -translate-y-1/2 rounded-full flex items-center justify-center py-2 px-3 z-10',
								isPrevDisabled ||
									(company?.slider_url
										? (company?.gallery as string[]).length + 1
										: (company?.gallery as string[]).length) < 2
									? 'bg-[#5964D3]/20'
									: 'bg-[#5964D3] cursor-pointer'
							)}>
							<ChevronLeftIcon className="text-white size-6 shrink-0" />
						</div>
						{company?.slider_url && (
							<SwiperSlide className="flex w-full lg:items-center justify-center">
								<img
									loading="lazy"
									style={isMobile ? {} : { maxWidth: '75%' }}
									className="lg:border-[4px] max-h-[350px] lg:max-h-[522px] object-cover object-center lg:rounded-[32px] border-[#5964D3]"
									src={company?.slider_url}
								/>
							</SwiperSlide>
						)}
						{company?.gallery.map((gallery, index) => (
							<SwiperSlide className="flex w-full lg:items-center justify-center" key={gallery}>
								<img
									loading="lazy"
									style={isMobile ? {} : { maxWidth: '75%' }}
									src={gallery}
									className="lg:border-[4px] max-h-[350px] lg:max-h-[522px] object-cover object-center lg:rounded-[32px] border-[#5964D3]"
								/>
							</SwiperSlide>
						))}
						<div
							ref={nextRef}
							className={clsx(
								'absolute max-lg:hidden size-10 right-0 top-1/2 transform -translate-y-1/2 rounded-full flex items-center justify-center py-2 px-3 z-10',
								isNextDisabled ||
									(company?.slider_url
										? (company?.gallery as string[]).length + 1
										: (company?.gallery as string[]).length) < 2
									? 'bg-[#5964D3]/20'
									: 'bg-[#5964D3] cursor-pointer'
							)}>
							<ChevronRightIcon className="text-white size-6 shrink-0" />
						</div>
					</Swiper>
				</Modal>
			)}

			<div className="lg:container max-lg:pt-3 max-lg:pb-6 max-lg:px-5 lg:px-[80px] mx-auto flex flex-col gap-6 lg:py-6">
				{/* <Breadcrumb
					options={[
						{
							name: company?.company_name as string,
							href: `/company-details/${companyId}`,
							current: true
						}
					]}
					theme="dark"
				/> */}
				<div className="flex self-start w-full items-center justify-between py-5">
					<div className="flex items-start w-full lg:items-center gap-2 lg:gap-4">
						<PinkEllipseIcon
							className="absolute top-[-5%] left-[-25%] w-[1250px] 2xl:w-[1500px] "
							style={{ height: 1050 }}
						/>
						<img
							loading="lazy"
							src={company?.logo_url}
							className="size-[60px] rounded-md object-cover object-center"
							alt={company?.company_name}
						/>
						<div className="flex flex-col gap-1 max-md:w-full">
							<h1 className="font-bold text-lg lg:text-[32px] text-primary">
								{company?.company_name}
							</h1>
							<div className="flex items-start md:items-center flex-col lg:flex-row max-md:w-full max-md:justify-between gap-[17px]">
								<p className="text-primary text-sm border px-3 py-1.5 rounded-full">
									{company?.company_type?.slice(0, isMobile ? 1 : 3).join(', ')}
								</p>
								<div className="flex items-start md:items-center max-md:grow max-md:w-full max-md:justify-between md:gap-2.5">
									<div className="flex md:ml-auto items-start md:items-center gap-2.5">
										<p className="text-sm text-primary">
											{Number(company?.average_rating).toFixed(1)}
										</p>
										<div className="flex items-center gap-1">
											<div className="flex items-start md:items-center">
												{Array.from({ length: 5 }, (_, index) => {
													const rating = company?.average_rating ?? 0
													const wholeStars = Math.floor(rating)
													const isHalfStar =
														index === wholeStars && rating % 1 >= 0.3 && rating % 1 < 0.8

													return (
														<React.Fragment key={index}>
															{index < wholeStars ? (
																<FaStar className="size-4 text-[#FFB400]" />
															) : isHalfStar ? (
																<FaStarHalfAlt className="size-4 text-[#FFB400]" />
															) : (
																<FaRegStar className="size-4 text-[#FFB400]" />
															)}
														</React.Fragment>
													)
												})}
											</div>
											<p className="text-primary md:hidden text-sm">({company?.total_reviews})</p>
										</div>
									</div>
									<p className="text-primary max-md:hidden text-sm">
										({company?.total_reviews}
										{''})
										{/* {company?.total_reviews === 1 ? t(tKey('review')) : t(tKey('reviews'))} */}
									</p>
								</div>

								<div className="flex items-center gap-2.5">
									<SmallClockIcon className="size-5 text-[#5964D3]" />
									<p className="text-primary max-md:text-sm">
										{DateTime.now().setLocale(appLanguage).weekdayLong}
									</p>
									<p
										className={clsx(
											'max-md:text-sm',
											!isCompanyOpen ? 'text-[#EF3364]' : 'text-[#4CAF50] '
										)}>
										{!isCompanyOpen ? (
											t(tKey('closed'))
										) : mappedSchedule[DateTime.now().weekday === 7 ? 0 : DateTime.now().weekday]
											.type === '24' ? (
											t(tKey('open'))
										) : (
											<>
												{(() => {
													const dayIndex = DateTime.now().weekday === 7 ? 0 : DateTime.now().weekday
													const schedule = mappedSchedule[dayIndex]

													const start = DateTime.fromObject(schedule?.start).toFormat('HH:mm')
													const pauseStart = DateTime.fromObject(schedule?.pause_start).toFormat(
														'HH:mm'
													)
													const pauseEnd = DateTime.fromObject(schedule?.pause_end).toFormat(
														'HH:mm'
													)
													const end = DateTime.fromObject(schedule?.end).toFormat('HH:mm')

													const hasPause = !DateTime.fromObject(schedule?.pause_start).equals(
														DateTime.fromObject(schedule?.pause_end)
													)

													return hasPause
														? `${start}-${pauseStart} | ${pauseEnd}-${end}`
														: `${start}-${end}`
												})()}
											</>
										)}
									</p>
								</div>
								<div className="flex">
									<MapPinIcon className="h-6 w-6 text-black-500" />
									<Link
										to={company?.google_map as string}
										target="_blank"
										className="bg-white rounded-md flex justify-between px-2 py-1.5 items-center">
										<p className="text-primary text-sm">
											{company?.address} {company?.address_no}, {company?.zip} {company?.city}
										</p>
										<div className="items-center justify-center text-sm px-1 text-[#6E00B7] underline">
											See on map
										</div>
									</Link>
								</div>
							</div>
							{/* <div className="flex items-center gap-2.5 lg:hidden">
								<SmallClockIcon className="size-5 text-[#5964D3]" />
								<p className="text-primary max-md:text-sm">
									{DateTime.now().setLocale(appLanguage).weekdayLong}
								</p>
								<p
									className={clsx(
										'max-md:text-sm',
										!isCompanyOpen ? 'text-[#EF3364]' : 'text-[#4CAF50] '
									)}>
									{!isCompanyOpen ? (
										t(tKey('closed'))
									) : mappedSchedule[DateTime.now().weekday === 7 ? 0 : DateTime.now().weekday]
											.type === '24' ? (
										t(tKey('open'))
									) : (
										<>
											{(() => {
												const dayIndex = DateTime.now().weekday === 7 ? 0 : DateTime.now().weekday
												const schedule = mappedSchedule[dayIndex]

												const start = DateTime.fromObject(schedule?.start).toFormat('HH:mm')
												const pauseStart = DateTime.fromObject(schedule?.pause_start).toFormat(
													'HH:mm'
												)
												const pauseEnd = DateTime.fromObject(schedule?.pause_end).toFormat('HH:mm')
												const end = DateTime.fromObject(schedule?.end).toFormat('HH:mm')

												const hasPause = !DateTime.fromObject(schedule?.pause_start).equals(
													DateTime.fromObject(schedule?.pause_end)
												)

												return hasPause
													? `${start}-${pauseStart} | ${pauseEnd}-${end}`
													: `${start}-${end}`
											})()}
										</>
									)}
								</p>
							</div> */}
						</div>
					</div>
					<div className="max-lg:hidden flex items-center gap-4 -mb-5">
						<div className="bg-white group border cursor-pointer rounded-full flex items-center justify-center">
							<ShareCompanyIcon
								onClick={() => setOpenShareModal(true)}
								className="cursor-pointer shrink-0"
							/>
						</div>
						<div
							onClick={toggleFavourite}
							className="bg-white group border cursor-pointer rounded-full size-12 p-3 flex items-center justify-center">
							<HeartIcon
								className={clsx(
									'group-hover:text-pink-400 group-hover:fill-pink-400',
									favouriteCompanies?.some(company => company._id === companyId)
										? 'text-pink-400 fill-pink-400'
										: 'text-primary-light'
								)}
							/>
						</div>
					</div>
				</div>

				<div>
					<div className="relative">
						<Swiper
							modules={[Pagination, Autoplay, Navigation]}
							navigation
							slidesPerView={3}
							spaceBetween={16}
							loop={true}
							autoplay={{
								delay: 2500,
								disableOnInteraction: false
							}}
							breakpoints={{
								768: { slidesPerView: 2 },
								1024: { slidesPerView: 3 }
							}}
							pagination={{ clickable: true }}
							className="swiper-container pagination-swiper company-details-swiper overflow-visible overflow-x-clip !mb-20">
							{company?.slider_url && (
								<SwiperSlide>
									<img
										onClick={() => {
											setSelectedImageIndex(0)
										}}
										loading="lazy"
										className="object-cover bg-white object-center border border-[#B790D8] h-52 cursor-pointer rounded-[18px] w-full"
										src={company.slider_url}
										alt="Slider Image"
									/>
								</SwiperSlide>
							)}

							{company?.gallery?.map((image, index) => (
								<SwiperSlide key={index}>
									<img
										onClick={() => {
											const imageIndex = company?.slider_url ? index + 1 : index
											setSelectedImageIndex(imageIndex)
										}}
										loading="lazy"
										className="object-cover bg-white object-center border border-[#B790D8] h-52 cursor-pointer rounded-[18px] w-full"
										src={image}
										alt={`Gallery Image ${index + 1}`}
									/>
								</SwiperSlide>
							))}
						</Swiper>
					</div>
				</div>

				<div className="flex max-lg:w-full max-lg:flex-col items-start gap-6 lg:gap-[37px]">
					<div className="flex max-lg:w-full flex-col gap-y-6 lg:gap-y-[33px] basis-full overflow-hidden lg:basis-[70%]">
						<div ref={categoriesRef} className="max-w-[99%] lg:max-w-[99%]">
							<Swiper
								slidesPerView="auto"
								spaceBetween={'8px'}
								loop={false}
								pagination={false}
								modules={[Navigation]}
								navigation={{
									prevEl: prevCategoryRef.current,
									nextEl: nextCategoryRef.current
								}}
								onBeforeInit={(swiper: SwiperClass) => {
									const params = swiper.params
									const navigation = params.navigation
									// @ts-ignore
									navigation.prevEl = prevCategoryRef.current
									// @ts-ignore
									navigation.nextEl = nextCategoryRef.current
								}}
								onSlideChange={(swiper: SwiperClass) => {
									setIsPrevCategoryDisabled(swiper.isBeginning)
									setIsNextCategoryDisabled(swiper.isEnd)
								}}
								onSwiper={(swiper: SwiperClass) => {
									const params = swiper.params
									const navigation = params.navigation
									// @ts-ignore
									navigation.prevEl = prevCategoryRef.current
									// @ts-ignore
									navigation.nextEl = nextCategoryRef.current
									swiper.navigation.init()
									swiper.navigation.update()
									setIsPrevCategoryDisabled(swiper.isBeginning)
									setIsNextCategoryDisabled(swiper.isEnd)
								}}
								className="relative ml-0">
								<div
									ref={prevCategoryRef}
									style={{ boxShadow: '0px 4px 24px 0px #7F9AB23D' }}
									className={clsx(
										'absolute size-5 lg:size-6 border border-[#0700271A] left-0 top-1/2 transform -translate-y-1/2 rounded-full flex items-center justify-center py-1 px-1.5 z-10',
										isPrevCategoryDisabled || categories?.length < 2
											? 'hidden'
											: 'bg-white cursor-pointer'
									)}>
									<ChevronLeftIcon className="text-primary size-3 lg:size-4 shrink-0" />
								</div>
								<SwiperSlide className="!w-fit">
									<div
										onClick={() => setSelectedCategory('general')}
										className={clsx(
											'lg:p-3 w-fit max-lg:py-2 max-lg:px-3 hover:bg-[#B790D8] max-lg:text-xs hover:text-white rounded-full cursor-pointer font-semibold text-center',
											selectedCategory === 'general'
												? 'bg-[#6E00B7] text-white'
												: 'bg-[#F9F7FA] text-primary'
										)}>
										{t(tKey('general'))}
									</div>
								</SwiperSlide>
								{categories.map(category => (
									<SwiperSlide className="!w-fit" key={category._id}>
										<div
											onClick={() => setSelectedCategory(category._id)}
											className={clsx(
												'lg:p-3 w-fit max-lg:py-2 max-lg:px-3 hover:bg-[#B790D8] max-lg:text-xs hover:text-white rounded-full cursor-pointer font-semibold text-center',
												selectedCategory === category._id
													? 'bg-[#6E00B7] text-white'
													: 'bg-[#F9F7FA] text-primary'
											)}>
											{category.category_name}
										</div>
									</SwiperSlide>
								))}
								<div
									ref={nextCategoryRef}
									className={clsx(
										'absolute size-5 lg:size-6 border border-[#0700271A] right-0 top-1/2 transform -translate-y-1/2 rounded-full flex items-center justify-center py-1 px-1.5 z-10',
										isNextCategoryDisabled || categories?.length < 2
											? 'hidden'
											: 'bg-white cursor-pointer'
									)}>
									<ChevronRightIcon className="text-primary size-3 lg:size-4 shrink-0" />
								</div>
							</Swiper>
						</div>
						<div className="flex flex-col gap-y-3 lg:gap-y-[19px]">
							<h1 className="text-primary font-domine font-bold lg:text-lg">
								{t(tKey('services'))}
							</h1>
							{servicesToDisplay.length > 0 ? (
								servicesToDisplay.map(service => (
									<div
										// style={{ boxShadow: '0px 4px 24px 0px #00000014' }}
										ref={servicesRef}
										key={service._id}
										onClick={() => {
											if (isMobile) {
												setSelectedService(service)
											}
										}}
										className="max-lg:cursor-pointer bg-white p-3 flex items-center justify-between gap-2 border-b border-[#B790D8]">
										<div className="flex basis-[80%] flex-col gap-y-2.5">
											<div className="flex items-center gap-2.5">
												<h1 className="text-primary font-domine font-bold text-sm">
													{service.name}
												</h1>
												{service.is_discount_active && service.discountedPrice && (
													<div className="bg-green-200 backdrop-blur-sm border-[0.5px] border-white py-0.5 px-2.5 rounded-full">
														<p className="text-black text-xs">
															{service.discount}% {t(tKey('off'))}
														</p>
													</div>
												)}
											</div>
											<p className="z-10 max-lg:hidden text-primary text-sm">
												{
													expandedServices[service._id]
														? service.description
														: service.description.slice(0, 140)
												}

												{service.description.length > 140 && (
													<span
														onClick={() => toggleExpand(service._id)}
														className="text-[#6E00B7] italic underline font-semibold cursor-pointer ml-1"
													>
														{expandedServices[service._id] ? "See less" : "...See more"}
													</span>
												)}
											</p>
											<div className="flex items-center gap-3">
												<p
													className={clsx('text-[#6E00B7] font-domine font-bold text-sm', {
														'line-through !text-black': service.is_discount_active
													})}>
													CHF {service.price?.toFixed(2)}
												</p>
												{service.is_discount_active && (
													<p className="text-[#6E00B7] font-domine font-bold text-sm">
														CHF {Number(service.discountedPrice)?.toFixed(2)}
													</p>
												)}
											</div>
										</div>
										<div className="flex justify-end basis-[20%] items-center gap-2">
											{/* <button
												onClick={() => setSelectedService(service)}
												className="rounded-full max-lg:hidden border border-[#5964D3] bg-white py-2 px-3 text-sm font-semibold text-[#5964D3]">
												{t(tKey('details'))}
											</button> */}
											{company?.marketing === '1' && (
												<button
													onClick={() => {
														navigate(`/create-appointment?id=${company?._id}`)
														const initialCategory = categories.find(
															category => service.id_category === category._id
														) as CompanyCategory
														dispatch(
															saveSelectedParameters({
																service,
																category: initialCategory
															})
														)
													}}
													className="border z-10 border-[#6E00B7] text-[#6E00B7] py-2 px-3 rounded-full font-semibold text-sm">
													{t(tKey('book'))}
												</button>
											)}
										</div>
									</div>
								))
							) : (
								<p className="text-primary">{t(tKey('noServices'))}</p>
							)}
							{visibleServices < filteredServices.length && (
								<div className="w-full justify-center flex border-b border-[#B790D8]">
									<button
										onClick={handleShowMore}
										className="bg-[#6E00B7] rounded-md font-light text-xs cursor-pointer flex items-center gap-2.5 p-2 text-white -mb-4 mt-5">
										{t(tKey('showMore'))}
									</button>
								</div>
							)}
						</div>
						{company?.about_us && (
							<div className="flex max-md:hidden flex-col gap-y-3 lg:gap-y-[19px]">
								<h1 className="text-primary font-domine font-bold lg:text-lg">
									{t(tKey('ourTeam'))}
								</h1>
								<p
									dangerouslySetInnerHTML={{ __html: company?.about_us as string }}
									className="text-primary text-sm"
								/>
							</div>
						)}
						{company?.transportation && (
							<div className="flex max-md:hidden flex-col gap-y-3 lg:gap-y-[19px]">
								<h1 className="text-primary font-domine font-bold lg:text-lg">
									{t(tKey('landmarks'))}
								</h1>
								<p
									dangerouslySetInnerHTML={{ __html: company?.transportation as string }}
									className="text-primary text-sm"
								/>
							</div>
						)}
						<div ref={aboutRef} className="flex lg:hidden flex-col gap-4">
							<h3 className="text-primary text-lg font-domine font-bold">{t(tKey('about'))}</h3>
							<div className="flex flex-col">
								<p
									ref={aboutCompanyRef}
									dangerouslySetInnerHTML={{ __html: company?.about_company as string }}
									className={clsx('text-primary text-sm', { 'line-clamp-3': !expanded })}
								/>
								{isEllipsisVisible && (
									<p
										onClick={() => setExpanded(prev => !prev)}
										className="text-sm underline cursor-pointer text-[#5964D3]">
										{!expanded ? t(tKey('readMore')) : t(tKey('collapse'))}
									</p>
								)}
							</div>
						</div>
						<div className="lg:hidden w-full flex flex-col gap-2.5">
							<h3 className="text-primary text-sm font-domine font-bold">
								{t(tKey('openingHours'))}
							</h3>
							<div className="flex items-center max-md:w-full gap-2.5">
								<img loading="lazy" src={ClockIcon} className="size-[28px]" />
								<h3 className="text-primary max-md:text-sm max-md:whitespace-nowrap">
									{DateTime.now().setLocale(appLanguage).weekdayLong}
								</h3>
								<p
									className={clsx(
										'max-md:text-sm max-md:whitespace-nowrap',
										!isCompanyOpen ? 'text-[#EF3364]' : 'text-[#4CAF50] '
									)}>
									{!isCompanyOpen ? (
										t(tKey('closed'))
									) : mappedSchedule[DateTime.now().weekday === 7 ? 0 : DateTime.now().weekday]
										.type === '24' ? (
										t(tKey('open'))
									) : (
										<>
											{(() => {
												const dayIndex = DateTime.now().weekday === 7 ? 0 : DateTime.now().weekday
												const schedule = mappedSchedule[dayIndex]

												const start = DateTime.fromObject(schedule?.start).toFormat('HH:mm')
												const pauseStart = DateTime.fromObject(schedule?.pause_start).toFormat(
													'HH:mm'
												)
												const pauseEnd = DateTime.fromObject(schedule?.pause_end).toFormat('HH:mm')
												const end = DateTime.fromObject(schedule?.end).toFormat('HH:mm')

												const hasPause = !DateTime.fromObject(schedule?.pause_start).equals(
													DateTime.fromObject(schedule?.pause_end)
												)

												return hasPause
													? `${start}-${pauseStart} | ${pauseEnd}-${end}`
													: `${start}-${end}`
											})()}
										</>
									)}
								</p>
							</div>
							{showWeekSchedule && (
								<div className="flex flex-col rounded-xl gap-2.5">
									{Array.from({ length: 7 }, (_, index) => index + 1).map(value => {
										const modifiedIndex = value === 7 ? 0 : value // Set Sunday to index 0
										const schedule = mappedSchedule[modifiedIndex]
										const isToday = days[modifiedIndex] === currentDay

										const start = DateTime.fromObject(schedule?.start).toFormat('HH:mm')
										const pauseStart = DateTime.fromObject(schedule?.pause_start).toFormat('HH:mm')
										const pauseEnd = DateTime.fromObject(schedule?.pause_end).toFormat('HH:mm')
										const end = DateTime.fromObject(schedule?.end).toFormat('HH:mm')
										const hasPause = !DateTime.fromObject(schedule?.pause_start).equals(
											DateTime.fromObject(schedule?.pause_end)
										)

										return (
											<div
												key={modifiedIndex}
												className={clsx(
													'flex items-center gap-1.5 rounded-full',
													isToday ? 'bg-white' : 'bg-transparent'
												)}>
												<span className="px-3 w-14 rounded-full flex items-center gap-1.5">
													{days[modifiedIndex]}
												</span>
												<div className="px-2 py-1.5 flex items-center gap-2.5">
													{schedule?.type === '24' ? (
														<span className="text-sm text-primary">{t(tKey('24Hours'))}</span>
													) : schedule?.type === 'Closed' ? (
														<span className="text-[#FF5648] text-sm">{t(tKey('closed'))}</span>
													) : schedule ? (
														<div className="flex items-center gap-2.5 whitespace-nowrap">
															<span className="text-sm text-primary">
																{hasPause ? `${start} - ${pauseStart}` : `${start} - ${end}`}
															</span>
															{hasPause && (
																<>
																	<div className="border-r border-[#B790D8] h-5 w-1" />
																	<span>{`${pauseEnd} - ${end}`}</span>
																</>
															)}
														</div>
													) : (
														<span className="text-[#FF5648] text-sm">{t(tKey('closed'))}</span>
													)}
												</div>
											</div>
										)
									})}
								</div>
							)}

							<p
								onClick={() => setShowWeekSchedule(prev => !prev)}
								className="cursor-pointer flex items-center gap-2.5 text-sm text-[#5964D3]">
								{showWeekSchedule ? t(tKey('showLess')) : t(tKey('showAllWeek'))}
								{showWeekSchedule ? (
									<ChevronUpIcon className="size-[18px]" />
								) : (
									<ChevronDownIcon className="size-[18px]" />
								)}
							</p>
						</div>
						<div className="lg:hidden w-full h-px bg-[#7F9AB233]" />
						{/* <div className="lg:hidden flex flex-col gap-2">
							<h3 className="text-primary font-domine font-bold">{t(tKey('contact'))}</h3>
							{contactDetails.map((contact, index) => (
								<div key={index} className="flex items-center gap-3">
									<React.Fragment key={index}>
										{contact.link ? (
											<Link
												to={contact.link}
												target="__blank"
												className={clsx('flex gap-x-3 items-center', {
													'underline text-[#5964D3] hover:text-red-500': contact.detail === 'AGB'
												})}>
												<img
													loading="lazy"
													src={contact.icon}
													className="h-[28px] w-[28px] shrink-0"
												/>
												<span
													className={clsx(
														'text-sm',
														contact.detail === 'AGB'
															? 'text-[#5964D3] hover:text-red-500'
															: 'text-primary'
													)}>
													{contact.detail}
												</span>
											</Link>
										) : (
											<div className="flex gap-x-3 items-center">
												<img
													loading="lazy"
													src={contact.icon}
													className="h-[28px] w-[28px] shrink-0"
												/>
												<span className="text-primary text-sm">{contact.detail}</span>
											</div>
										)}
									</React.Fragment>
								</div>
							))}
						</div> */}
						<div className="relative lg:hidden flex items-end md:items-center justify-center md:justify-end">
							<iframe
								loading="lazy"
								className="w-full h-[179px]"
								src={company?.google_iframe}></iframe>
							<Link
								to={company?.google_map as string}
								target="_blank"
								style={{ boxShadow: '0px 4px 24px 0px #00000014' }}
								className="absolute w-3/4 left-1/2 translate-x-[-50%] bottom-[21px] bg-white rounded-md flex justify-between gap-2.5 p-2.5 items-center">
								<p className="text-primary text-sm">
									{company?.address} {company?.address_no}, {company?.zip} {company?.city}
								</p>
								<div
									className="rounded-full shrink-0 px-1 py-0.5 h-9 flex items-center justify-center"
									style={{ boxShadow: '0px 4px 24px 0px #0000001F' }}>
									<img loading="lazy" src={NavigationIcon} />
								</div>
							</Link>
						</div>
						<div ref={reviewsRef} className="flex flex-col gap-6">
							<div className="flex justify-between">
								<h1 className="text-primary font-domine font-bold text-lg">{t(tKey('reviews'))}</h1>
								{reviews.length > 6 && !showAllReviews && (
									<button
										onClick={() => setShowAllReviews(true)}
										className="text-white bg-[#6E00B7] cursor-pointer px-3 py-2 rounded-md text-sm font-normal">
										{t(tKey('seeAllReviews'))}
									</button>
								)}
							</div>
							{/* <div className="bg-[#DCD9EB] gap-[5px] rounded-full py-2 lg:py-3 px-6 flex items-center justify-center">
								<div className="bg-[#FFB400] rounded-[6px] h-8 px-3 flex items-center justify-center">
									<p className="font-domine font-bold text-primary text-xl">
										{Number(company?.average_rating).toFixed(1)}
									</p>
								</div>
								{Array.from({ length: 5 }, (_, index) => {
									const rating = company?.average_rating ?? 0
									const wholeStars = Math.floor(rating)
									const isHalfStar = index === wholeStars && rating % 1 >= 0.3 && rating % 1 < 0.8

									return (
										<React.Fragment key={index}>
											{index < wholeStars ? (
												<FaStar className="size-4 text-[#FFB400]" />
											) : isHalfStar ? (
												<FaStarHalfAlt className="size-4 text-[#FFB400]" />
											) : (
												<FaRegStar className="size-4 text-[#FFB400]" />
											)}
										</React.Fragment>
									)
								})}

								<p className="text-primary max-md:hidden font-semibold text-sm">
									{company?.total_reviews}{' '}
									{company?.total_reviews === 1 ? t(tKey('review')) : t(tKey('reviews'))}
								</p>
								<p className="text-primary md:hidden font-semibold text-sm">
									({company?.total_reviews})
								</p>
							</div> */}
							<div className="flex flex-col gap-4">
								<div className="grid grid-cols-1 lg:grid-cols-2 items-start gap-4">
									<Swiper
										slidesPerView={1}
										breakpoints={{
											768: { slidesPerView: Math.min(reviews.length, 2) },
											1024: { slidesPerView: Math.min(reviews.length, 4) }
										}}
										spaceBetween={10}
										loop={reviews.length > 4} // disable loop if not enough slides
										autoplay={
											reviews.length > 4
												? { delay: 2500, disableOnInteraction: false }
												: false
										}
										pagination={{ clickable: true }}
										navigation={{
											nextEl: '.swiper-button-next-custom',
											prevEl: '.swiper-button-prev-custom'
										}}
										modules={[Pagination, Autoplay, Navigation]}
										className={`max-w-6xl mx-auto testimonial-swiper pagination-swiper overflow-visible mb-8 !pb-10`}
									>
										{(showAllReviews ? reviews : reviews.slice(0, 6))
											.sort(
												(a, b) =>
													DateTime.fromISO(b.created_date).toMillis() -
													DateTime.fromISO(a.created_date).toMillis()
											)
											.map(review => (
												<SwiperSlide key={review._id} className="!w-auto min-w-[280px]">
													<div
														style={{ boxShadow: '0px 4px 24px 0px #1232580F' }}
														className="border border-[#D3E3F1] p-4 bg-white gap-3.5 rounded-xl flex flex-col w-[280px]"
													>
														<div className="flex">
															<img
																loading="lazy"
																src={
																	!review.id_client ||
																	review.id_client === null ||
																	review.id_client?.profile_url === 'crm'
																		? ProfilePhotoIcon
																		: review.id_client?.profile_url
																}
																className="lg:size-14 size-8 rounded-full shrink-0 border border-[#CFD8DC] object-cover object-center"
															/>
															<div className="flex w-full flex-col gap-3 justify-center px-3.5">
																<div className="items-start flex flex-col w-full justify-between">
																	<h3 className="text-primary font-bold text-sm">
																		{review.id_client
																			? review.id_client?.fname + ' ' + review.id_client?.lname
																			: review?.client_name}
																	</h3>
																	<p className="text-[#07002780] text-xs">
																		{getDuration(DateTime.fromISO(review.created_date))} ago
																	</p>
																</div>
															</div>
														</div>
														<div className="flex w-full flex-col gap-3">
															<div className="flex items-center w-full justify-between">
																<div className="flex items-center gap-1">
																	{[1, 2, 3, 4, 5].map(star => (
																		<StarIcon
																			key={star}
																			className={clsx(
																				review.stars >= star
																					? 'text-[#FFB400] stroke-[#FFB400]'
																					: 'text-white stroke-[#FFB400]',
																				'h-4 w-4 flex-shrink-0'
																			)}
																			aria-hidden="true"
																		/>
																	))}
																	<span className="font-semibold px-2">
																		{Number(review.stars).toFixed(1)}
																	</span>
																</div>
															</div>
															<p className="text-primary text-sm min-h-40">
																{review.review.slice(0, 300)}
															</p>
														</div>
													</div>
												</SwiperSlide>
											))}

										<div className="flex justify-center items-center gap-4 absolute w-full bottom-[-12%]">
											<button className="swiper-button-prev-custom w-10 h-10 rounded-full flex items-center justify-center text-white text-lg">
												<img src={SliderLeftArrow} alt="SliderLeftArrow" />
											</button>
											<button className="swiper-button-next-custom w-10 h-10 rounded-full flex items-center justify-center text-white text-lg">
												<img src={SliderRightArrow} alt="SliderRightArrow" />
											</button>
										</div>
									</Swiper>

								</div>
							</div>
							{!reviews.find(review => review.id_client?._id === auth.id)?._id &&
								auth.accessToken && (
									<div className="grow">
										<form
											onSubmit={handleReviewSubmit}
											className="relative grow flex flex-col gap-y-4 w-full">
											<div className="flex flex-col gap-y-4">
												<h4 className="font-domine text-lg font-semibold text-primary">
													{t(tKey('addReviewDescription'))}
												</h4>

												<div className="flex items-center gap-2">
													{[1, 2, 3, 4, 5].map(rating => (
														<StarIcon
															key={rating}
															onClick={() =>
																setReviewData(prev => ({
																	review: prev?.review as string,
																	stars: rating
																}))
															}
															className={clsx(
																(reviewData?.stars ?? 0) >= rating
																	? 'text-[#FFB400] stroke-[#FFB400]'
																	: 'text-white stroke-[#FFB400]',
																'md:h-4 md:w-4 h-3 w-3 flex-shrink-0 cursor-pointer'
															)}
															aria-hidden="true"
														/>
													))}
												</div>
											</div>

											<div className="flex relative items-center grow w-full">
												<textarea
													style={{ boxShadow: '0px 4px 24px 0px #1232580F' }}
													value={reviewData?.review}
													onChange={event =>
														setReviewData(prev => ({
															stars: prev?.stars as number,
															review: event.target.value
														}))
													}
													rows={3}
													required
													placeholder={t(tKey('leaveReview'))}
													className="border resize-none border-[#D3E3F1] py-3 px-4 rounded-[6px] text-primary placeholder:text-[#070027B2] text-sm w-full"
												/>
												<button
													type="submit"
													className="absolute right-3 rounded-full bg-[#5964D3] p-1.5">
													<svg
														width="40"
														height="40"
														viewBox="0 0 40 40"
														fill="none"
														xmlns="http://www.w3.org/2000/svg">
														<rect width="40" height="40" rx="20" fill="#5964D3" />
														<path
															d="M27.223 20.838L13.2655 26.7225C12.9642 26.843 12.6779 26.8171 12.4068 26.6448C12.1356 26.4723 12 26.2219 12 25.8938V14.1053C12 13.7771 12.1356 13.5268 12.4068 13.3543C12.6779 13.1819 12.9642 13.156 13.2655 13.2765L27.223 19.161C27.5948 19.3252 27.7807 19.6047 27.7807 19.9995C27.7807 20.3944 27.5948 20.6739 27.223 20.838ZM13.5 24.9995L25.35 19.9995L13.5 14.9995V18.6918L18.923 19.9995L13.5 21.3073V24.9995Z"
															fill="white"
														/>
													</svg>
												</button>
											</div>
										</form>
									</div>
								)}
							{company?.about_us && (
								<div className="flex md:hidden flex-col gap-y-3 lg:gap-y-[19px]">
									<h1 className="text-primary font-domine font-bold lg:text-lg">
										{t(tKey('ourTeam'))}
									</h1>
									<p
										dangerouslySetInnerHTML={{ __html: company?.about_us as string }}
										className="text-primary text-sm"
									/>
								</div>
							)}
							{company?.transportation && (
								<div className="flex md:hidden flex-col gap-y-3 lg:gap-y-[19px]">
									<h1 className="text-primary font-domine font-bold lg:text-lg">
										{t(tKey('landmarks'))}
									</h1>
									<p
										dangerouslySetInnerHTML={{ __html: company?.transportation as string }}
										className="text-primary text-sm"
									/>
								</div>
							)}
							{faqs.length > 0 && (
								<div ref={faqsRef} className="flex lg:hidden flex-col gap-3.5">
									<h3 className="text-primary text-lg font-domine font-bold">FAQs</h3>
									<div className="flex flex-col">
										{faqs.map(faq => (
											<Disclosure key={faq._id} as="div">
												<DisclosureButton className="group py-5 border-b border-[#D3E3F1] flex w-full items-center justify-between">
													<h3 className="text-primary text-left text-sm font-domine group-data-[hover]:text-[#5964D3] group-data-[open]:text-[#5964D3] font-bold">
														{appLanguage === Language.EN ? faq.question_en : faq.question_de}
													</h3>
													<ChevronDownIcon className="size-4 shrink-0 text-primary group-data-[hover]:text-[#5964D3] group-data-[open]:rotate-180" />
												</DisclosureButton>
												<DisclosurePanel className="mt-5">
													<p
														dangerouslySetInnerHTML={{
															__html: appLanguage === Language.EN ? faq.answer_en : faq.answer_de
														}}
														className="text-[#4C6780] faq"
													/>
												</DisclosurePanel>
											</Disclosure>
										))}
									</div>
								</div>
							)}
						</div>
						{company?.about_company && (
							<div className="flex max-md:hidden flex-col gap-y-3 lg:gap-y-[19px]">
								<h1 className="text-primary font-domine font-bold text-4xl">
									<span
										className=""
										dangerouslySetInnerHTML={{
											__html: `${t(tKey('aboutUs'))}`
										}}></span>
								</h1>
								<p
									dangerouslySetInnerHTML={{ __html: company?.about_company as string }}
									className="text-primary text-sm"
								/>
							</div>
						)}
						<div>
							<AboutCompanySection
								company={company}
								contactDetails={contactDetails}
								faqs={faqs}
								mappedSchedule={mappedSchedule}
								appLanguage={appLanguage}
								t={t}
								tKey={tKey}
								days={days}
								currentDay={currentDay}
								isCompanyOpen={isCompanyOpen}
								aboutCompanyRef={aboutCompanyRef}
								faqsRef={faqsRef}
								expanded={expanded}
								setExpanded={setExpanded}
								isEllipsisVisible={isEllipsisVisible}
								showWeekSchedule={showWeekSchedule}
								setShowWeekSchedule={setShowWeekSchedule}
								NavigationIcon={NavigationIcon}
								ClockIcon={ClockIcon}
								Language={Language}
							/>
						</div>
					</div>

					<div className="flex rounded-b-3xl shrink-0 overflow-hidden flex-col max-lg:hidden basis-[30%] rounded-3xl">
						{/* <div className="relative max-lg:hidden flex items-end md:items-center justify-center md:justify-end">
							<iframe
								loading="lazy"
								className="w-full rounded-t-3xl h-[195px]"
								src={company?.google_iframe}></iframe>
							<Link
								to={company?.google_map as string}
								target="_blank"
								style={{ boxShadow: '0px 4px 24px 0px #00000014' }}
								className="absolute w-3/4 left-1/2 translate-x-[-50%] bottom-[21px] bg-white rounded-md flex justify-between gap-2.5 p-2.5 items-center">
								<p className="text-primary text-sm">
									{company?.address} {company?.address_no}, {company?.zip} {company?.city}
								</p>
								<div
									className="rounded-full shrink-0 px-1 py-0.5 h-9 flex items-center justify-center"
									style={{ boxShadow: '0px 4px 24px 0px #0000001F' }}>
									<img loading="lazy" src={NavigationIcon} />
								</div>
							</Link>
						</div> */}
						<div className="flex flex-col max-lg:hidden gap-6 p-5">
							{/* <div className="flex max-lg:hidden flex-col gap-3">
								<h3 className="text-primary text-sm font-domine font-bold">{t(tKey('aboutMe'))}</h3>
								<div className="flex flex-col">
									<p
										ref={aboutCompanyRef}
										dangerouslySetInnerHTML={{ __html: company?.about_company as string }}
										className={clsx('text-primary text-sm', { 'line-clamp-3': !expanded })}
									/>
									{isEllipsisVisible && (
										<p
											onClick={() => setExpanded(prev => !prev)}
											className="text-sm underline cursor-pointer text-[#5964D3]">
											{!expanded ? t(tKey('readMore')) : t(tKey('collapse'))}
										</p>
									)}
								</div>
							</div> */}
							<div>
								<div className="flex flex-col gap-1 max-md:w-full">
									<div className="flex items-center">
										<img
											loading="lazy"
											src={company?.logo_url}
											className="size-[60px] rounded-md object-cover object-center"
											alt={company?.company_name}
										/>
										<h1 className="font-bold text-lg lg:text-[32px] text-primary px-3">
											{company?.company_name}
										</h1>
									</div>
									<div className="flex items-center max-md:w-full max-md:justify-between md:gap-[17px]">
										<div className="flex items-center max-md:grow max-md:w-full max-md:justify-between md:gap-2.5">
											<div className="flex max-md:ml-auto items-center gap-2.5">
												<p className="text-sm text-primary">
													{Number(company?.average_rating).toFixed(1)}
												</p>
												<div className="flex items-center gap-1">
													<div className="flex items-center">
														{Array.from({ length: 5 }, (_, index) => {
															const rating = company?.average_rating ?? 0
															const wholeStars = Math.floor(rating)
															const isHalfStar =
																index === wholeStars && rating % 1 >= 0.3 && rating % 1 < 0.8

															return (
																<React.Fragment key={index}>
																	{index < wholeStars ? (
																		<FaStar className="size-4 text-[#FFB400]" />
																	) : isHalfStar ? (
																		<FaStarHalfAlt className="size-4 text-[#FFB400]" />
																	) : (
																		<FaRegStar className="size-4 text-[#FFB400]" />
																	)}
																</React.Fragment>
															)
														})}
													</div>
													<p className="text-primary md:hidden text-sm">
														({company?.total_reviews})
													</p>
												</div>
											</div>
											<p className="text-primary max-md:hidden text-sm">
												({company?.total_reviews}
												{''})
												{/* {company?.total_reviews === 1 ? t(tKey('review')) : t(tKey('reviews'))} */}
											</p>
										</div>
									</div>
								</div>
							</div>
							<div className="pb-5 max-lg:hidden border-y flex flex-col gap-2 border-[#FFFFFF80]">
								<Link
									to={`/company/${company?._id}/agb`}
									className="cursor-pointer underline text-[#5964D3]"
									target="_blank">
									{t('auth.register.labels.terms')}
								</Link>
								<button onClick={() => navigate(`/create-appointment?id=${company?._id}`)} className="text-white bg-[#6E00B7] cursor-pointer px-3 py-2.5 rounded-md text-md font-normal">
									Book Now
								</button>
							</div>
							<div className="flex max-lg:hidden flex-col gap-2.5">
								<h3 className="text-primary text-sm font-domine font-bold">
									{t(tKey('openingHours'))}
								</h3>
								<div className="flex items-center gap-2.5">
									<img loading="lazy" src={ClockIcon} className="size-[28px]" />
									<h3 className="text-primary">
										{DateTime.now().setLocale(appLanguage).weekdayLong}
									</h3>
									<p className={clsx(!isCompanyOpen ? 'text-[#EF3364]' : 'text-[#4CAF50] ')}>
										{!isCompanyOpen ? (
											t(tKey('closed'))
										) : mappedSchedule[DateTime.now().weekday === 7 ? 0 : DateTime.now().weekday]
											.type === '24' ? (
											t(tKey('open'))
										) : (
											<>
												{(() => {
													const dayIndex = DateTime.now().weekday === 7 ? 0 : DateTime.now().weekday
													const schedule = mappedSchedule[dayIndex]

													const start = DateTime.fromObject(schedule?.start).toFormat('HH:mm')
													const pauseStart = DateTime.fromObject(schedule?.pause_start).toFormat(
														'HH:mm'
													)
													const pauseEnd = DateTime.fromObject(schedule?.pause_end).toFormat(
														'HH:mm'
													)
													const end = DateTime.fromObject(schedule?.end).toFormat('HH:mm')

													const hasPause = !DateTime.fromObject(schedule?.pause_start).equals(
														DateTime.fromObject(schedule?.pause_end)
													)

													return hasPause
														? `${start}-${pauseStart} | ${pauseEnd}-${end}`
														: `${start}-${end}`
												})()}
											</>
										)}
									</p>
									<p
										onClick={() => setShowWeekSchedule(prev => !prev)}
										className="cursor-pointer flex items-center gap-2.5 text-sm text-[#5964D3]">
										{showWeekSchedule ? (
											<ChevronUpIcon className="size-[18px]" />
										) : (
											<ChevronDownIcon className="size-[18px]" />
										)}
									</p>
								</div>
								{showWeekSchedule && (
									<div className="flex flex-col rounded-xl gap-2.5">
										{Array.from({ length: 7 }, (_, index) => index + 1).map(value => {
											const modifiedIndex = value === 7 ? 0 : value // Set Sunday to index 0
											const schedule = mappedSchedule[modifiedIndex]
											const isToday = days[modifiedIndex] === currentDay

											const start = DateTime.fromObject(schedule?.start).toFormat('HH:mm')
											const pauseStart = DateTime.fromObject(schedule?.pause_start).toFormat(
												'HH:mm'
											)
											const pauseEnd = DateTime.fromObject(schedule?.pause_end).toFormat('HH:mm')
											const end = DateTime.fromObject(schedule?.end).toFormat('HH:mm')
											const hasPause = !DateTime.fromObject(schedule?.pause_start).equals(
												DateTime.fromObject(schedule?.pause_end)
											)

											return (
												<div
													key={modifiedIndex}
													className={clsx(
														'flex items-center gap-1.5 rounded-full',
														isToday ? 'bg-white' : 'bg-transparent'
													)}>
													<span className="px-3 w-14 rounded-full flex items-center gap-1.5">
														{days[modifiedIndex]}
													</span>
													<div className="px-2 py-1.5 flex items-center gap-2.5">
														{schedule?.type === '24' ? (
															<span className="text-sm text-primary">{t(tKey('24Hours'))}</span>
														) : schedule?.type === 'Closed' ? (
															<span className="text-[#FF5648] text-sm">{t(tKey('closed'))}</span>
														) : schedule ? (
															<div className="flex items-center gap-2.5 whitespace-nowrap">
																<span className="text-sm text-primary">
																	{hasPause ? `${start} - ${pauseStart}` : `${start} - ${end}`}
																</span>
																{hasPause && (
																	<>
																		<div className="border-r border-[#B790D8] h-5 w-1" />
																		<span>{`${pauseEnd} - ${end}`}</span>
																	</>
																)}
															</div>
														) : (
															<span className="text-[#FF5648] text-sm">{t(tKey('closed'))}</span>
														)}
													</div>
												</div>
											)
										})}
									</div>
								)}

								{/* <p
									onClick={() => setShowWeekSchedule(prev => !prev)}
									className="cursor-pointer flex items-center gap-2.5 text-sm text-[#5964D3]">
									{showWeekSchedule ? t(tKey('showLess')) : t(tKey('showAllWeek'))}
									{showWeekSchedule ? (
										<ChevronUpIcon className="size-[18px]" />
									) : (
										<ChevronDownIcon className="size-[18px]" />
									)}
								</p> */}
								<div className="flex">
									<MapPinIcon className="h-6 w-6 text-black-500" />
									<Link
										to={company?.google_map as string}
										target="_blank"
										className="bg-white rounded-md flex flex-col justify-between px-2 py-1.5 items-start">
										<p className="text-primary text-sm">
											{company?.address} {company?.address_no}, {company?.zip} {company?.city}
										</p>
										<div className="items-start justify-start text-sm px-1 text-[#6E00B7] underline">
											See on map
										</div>
									</Link>
								</div>
							</div>

							{faqs.length > 0 && (
								<div ref={faqsRef} className="flex flex-col gap-2.5">
									<Disclosure as="div">
										<DisclosureButton className="group flex w-full items-center justify-between">
											<h3 className="text-primary text-sm font-domine font-bold">FAQs</h3>
											<ChevronRightIcon className="size-5 text-primary group-data-[open]:rotate-90" />
										</DisclosureButton>
										<DisclosurePanel>
											{faqs.map(faq => (
												<Disclosure key={faq._id} as="div">
													<DisclosureButton className="group mt-5 pb-5 data-[open]:border-b-0 border-b border-[#FFFFFF80] data-[open]:pb-0 flex w-full items-center justify-between">
														<h3 className="text-primary text-left text-sm font-domine group-data-[hover]:text-[#5964D3] group-data-[open]:text-[#5964D3] font-bold">
															{appLanguage === Language.EN ? faq.question_en : faq.question_de}
														</h3>
														<ChevronDownIcon className="size-4 shrink-0 text-primary group-data-[hover]:text-[#5964D3] group-data-[open]:rotate-180" />
													</DisclosureButton>
													<DisclosurePanel className="mt-5 pb-3 border-b border-[#FFFFFF80]">
														<p
															dangerouslySetInnerHTML={{
																__html: appLanguage === Language.EN ? faq.answer_en : faq.answer_de
															}}
															className="text-[#070027CC] faq"
														/>
													</DisclosurePanel>
												</Disclosure>
											))}
										</DisclosurePanel>
									</Disclosure>
								</div>
							)}
						</div>
					</div>
				</div>
			</div>
			<div>
				<ProvidersNearbySection />
			</div>
			<Footer className="lg:mt-10 mt-5" />

			<Drawer.Root fixed direction="top" open={showTabs} modal={false} dismissible={false}>
				<Drawer.Content className="bg-white h-fit pt-3 z-50 flex flex-col gap-3 px-5 w-full inset-x-0 fixed top-0">
					<div className="flex w-full items-center justify-between">
						<div
							style={{ backdropFilter: 'blur(4px)' }}
							onClick={() => navigate(-1)}
							className="border cursor-pointer flex items-center bg-white justify-center border-[#CFD8DC] rounded-full size-6">
							<ChevronLeftIcon className="size-3.5 text-primary" />
						</div>
						<div className="flex items-center gap-[11px]">
							<ShareCompanyIcon
								onClick={() => setOpenShareModal(true)}
								className="cursor-pointer size-[26px]"
							/>
							<div
								onClick={toggleFavourite}
								className="bg-white group cursor-pointer rounded-full size-[26px] p-1.5 flex items-center justify-center">
								<HeartIcon
									className={clsx(
										'group-hover:text-pink-400 group-hover:fill-pink-400',
										favouriteCompanies?.some(company => company._id === companyId)
											? 'text-pink-400 fill-pink-400'
											: 'text-primary-light'
									)}
								/>
							</div>
						</div>
					</div>
					<TabGroup>
						<TabList className="border-b bg-white lg:hidden border-[#7F9AB24D] flex items-center gap-[15px] justify-evenly">
							{tabOptions.map(tab => (
								<Tab
									key={tab.name}
									onClick={() => handleTabClick(tab.value)}
									className="text-primary py-1 px-2 text-xs font-semibold focus:outline-none data-[selected]:border-b-[3px] data-[selected]:border-[#5964D3] data-[selected]:text-[#5964D3] data-[hover]:text-[#5964D3] data-[selected]:data-[hover]:text-[#5964D3]">
									{tab.name}
								</Tab>
							))}
						</TabList>
					</TabGroup>
				</Drawer.Content>
			</Drawer.Root>
		</AppLayout>
	)
}
