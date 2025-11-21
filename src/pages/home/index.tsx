import { useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useNavigate, useSearchParams } from 'react-router-dom'

import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import { SwiperRef } from 'swiper/react'

import HomepageDesktop from 'assets/jpgs/homepage-desktop.jpg'
import HomepageMobile from 'assets/jpgs/homepage-mobile.jpg'
import { ReactComponent as PinkEllipseIcon } from 'assets/svgs/pink-ellipse.svg'
import RightArrow from 'assets/svgs/right-arrow.svg'
import { ReactComponent as SemiBlueEllipseIcon } from 'assets/svgs/semi-blue-ellipse.svg'
import { Footer } from 'components/app/footer'
import { AppLayout } from 'components/app/layout'
import AppointmentSteps from 'components/home/appointment-steps'
import { FAQ } from 'components/home/faq'
import PromotionSection from 'components/home/promotion-section'
import ProvidersSection from 'components/home/provider-section'
import { SubscriptionBox } from 'components/home/subscription-box'
import WhyChooseSection from 'components/home/why-choose-section'
import { useAppSelector } from 'hooks'
import useIsMobile from 'hooks/useIsMobile'
import { getTKey } from 'utils/language'


import NewArrivalSection from 'components/home/newarrival-section'
import { SearchBox } from 'components/home/search-box'
import StylecornerproSection from 'components/home/stylecornerpro-section'
import TestimonialSection from 'components/home/testimonial-section'
import './slider.css'

export const Home = () => {
	const { t } = useTranslation()
	const isMobile = useIsMobile()
	const navigate = useNavigate()
	const [searchParams] = useSearchParams()

	const swiperRef = useRef<SwiperRef>(null)
	const prevRef = useRef<HTMLDivElement>(null)
	const nextRef = useRef<HTMLDivElement>(null)

	const auth = useAppSelector(state => state.auth)

	const [currentSlideIndex, setCurrentSlideIndex] = useState(0)

	const tKey = getTKey('home')
	const companyId = searchParams.get('id')

	const statistics = [
		{ title: t(tKey('labels.appointmentsBookedToday')), stat: 100 },
		{ title: t(tKey('labels.partnerBusiness')), stat: 25 },
		{ title: t(tKey('labels.stylists')), stat: 2500 }
	]

	const handleBarClick = (index: number) => {
		if (swiperRef.current) {
			swiperRef.current.swiper.slideTo(index)
		}
	}

	return (
		<AppLayout
			onLogoClick={() => navigate(`/company-details/${companyId}`)}
			renderDashboardHeader={!!auth.accessToken}
			renderHomeHeader={!auth.accessToken}>
			<div className="flex flex-col min-h-screen">
				<div className="flex-grow">
					{!isMobile && (
						<div className="overflow-visible relative flex max-lg:hidden">
							<div className="w-[95%] bg-center bg-no-repeat bg-cover items-start px-40 pb-10 justify-between h-full">
								<div className="flex flex-col items-center py-20 gap-[33px] justify-center">
									<div className="flex flex-col relative z-20 gap-3 w-full max-w-5xl">
										{/* <h5 className="text-[#D2998D] whitespace-nowrap font-semibold italic text-lg">
											{t(tKey('labels.anytime'))}
										</h5> */}
										<h1 className="text-primary font-bold text-[105px] leading-none">
											{/* {t(tKey('headings.easyBooking'))} */}
											<span
												className=""
												dangerouslySetInnerHTML={{
													__html: `${t(tKey('headings.easyBooking'))}`
												}}
											></span>
										</h1>

										<h5 className="text-primary my-5 text-lg flex items-center">
											{/* SVG Right Arrow before the text */}
											<img src={RightArrow} alt="Right Arrow" width={70} height={20} className="ms-20 me-10" />
											<span
												className="text-primary text-lg"
												dangerouslySetInnerHTML={{
													__html: `${t(tKey('headings.easyBookingSubtitle'))}`
												}}
											></span>
										</h5>

									</div>
									<SearchBox />
								</div>
							</div>
							<SemiBlueEllipseIcon className="absolute top-[-40%] 2xl:left-[-20%] left-[-30%]" style={{ width: 1450, height: 1050 }} />
							{/* <BlueEllipseIcon className="absolute translate-x-40 -translate-y-20" /> */}

							{/* <div className="absolute bottom-6 inset-x-0 left-1/2 w-1/2 flex justify-center items-center gap-2.5">
								{Array.from({ length: 4 }).map((_, index) => (
									<div
										key={index}
										className={clsx(
											'h-[3px] w-24',
											index === currentSlideIndex ? 'bg-white' : 'bg-white/50'
										)}></div>
								))}
							</div> */}

							<div className="absolute left-2/3 h-full right-0 z-1 top-4">
								{/* <Swiper
									slidesPerView={1}
									loop={true}
									className="h-full"
									ref={swiperRef}
									autoplay={{
										delay: 2500,
										disableOnInteraction: false
									}}
									modules={[Navigation, Autoplay]}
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
										setCurrentSlideIndex(swiper.realIndex)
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
									}}>
									<SwiperSlide className="w-full h-full">
										<img src={HomeCarousel1} className="object-cover h-full w-full" />
									</SwiperSlide>
									<SwiperSlide className="w-full h-full">
										<img src={HomeCarousel2} className="object-cover h-full w-full" />
									</SwiperSlide>
									<SwiperSlide className="w-full h-full">
										<img src={HomeCarousel3} className="object-cover h-full w-full" />
									</SwiperSlide>
									<SwiperSlide className="w-full h-full">
										<img src={HomeCarousel4} className="object-cover h-full w-full" />
									</SwiperSlide>
								</Swiper> */}
								<img src={HomepageDesktop} className="object-cover h-full w-[700px]" />
							</div>
						</div>
					)}

					{isMobile && (
						<div className="flex flex-col gap-4 lg:hidden">
							<div className="relative bg-[#f17eb80f] flex flex-col items-start px-5 py-10 justify-between">
								<div className="flex flex-col items-center gap-6 justify-center">
									<div className="flex flex-col relative z-20 gap-3 w-full max-w-5xl">
										<h1 className="text-primary font-bold text-[45px] leading-none">
											<span
												className=""
												dangerouslySetInnerHTML={{
													__html: `${t(tKey('headings.easyBooking'))}`
												}}
											></span>
										</h1>

										<h5 className="text-primary my-5 text-lg flex items-center">
											<img src={RightArrow} alt="Right Arrow" width={50} height={20} className="ms-5 me-5" />
											<span
												className="text-primary text-xs"
												dangerouslySetInnerHTML={{
													__html: `${t(tKey('headings.easyBookingMobileSubtitle'))}`
												}}
											></span>
										</h5>

									</div>
									<SearchBox />
								</div>
								<PinkEllipseIcon className="absolute size-[90%] left-0" />
								{/* <BlueEllipseIcon className="absolute size-[90%] right-0" /> */}
							</div>

							<div>
								{/* <Swiper
									slidesPerView={1}
									loop={true}
									ref={swiperRef}
									autoplay={{
										delay: 2500,
										disableOnInteraction: false
									}}
									modules={[Navigation, Autoplay]}
									className="relative"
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
										setCurrentSlideIndex(swiper.realIndex)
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
									}}>
									<div className="absolute bottom-5 mx-6 inset-x-0 z-10 grid grid-cols-4 justify-center items-center gap-2.5">
										{Array.from({ length: 4 }).map((_, index) => (
											<div
												key={index}
												className={clsx(
													'h-[3px] w-full',
													index === currentSlideIndex ? 'bg-white' : 'bg-white/50'
												)}></div>
										))}
									</div>
									<SwiperSlide>
										<img src={HomeCarousel1} />
									</SwiperSlide>
									<SwiperSlide>
										<img src={HomeCarousel2} />
									</SwiperSlide>
									<SwiperSlide>
										<img src={HomeCarousel3} />
									</SwiperSlide>
									<SwiperSlide>
										<img src={HomeCarousel4} />
									</SwiperSlide>
								</Swiper> */}
								<img src={HomepageMobile} className="object-cover h-full w-full px-5" />
							</div>
						</div>
					)}

					{/* <div
						style={{
							background: 'linear-gradient(119.36deg, #5166D6 -12.41%, #1A2146 100%)'
						}}
						className="py-6 px-5 md:px-[120px] flex items-center justify-evenly gap-2.5">
						{statistics.map((statsValue, index) => (
							<div key={index} className="flex flex-col items-center gap-1.5">
								<CountUp
									end={statsValue.stat}
									duration={5}
									suffix="+"
									className="text-white text-[32px] leading-[27px] md:leading-[64px] md:text-[40px] font-bold"
								/>
								<h5 className="text-white text-center text-xs md:text-lg">{statsValue.title}</h5>
							</div>
						))}
					</div> */}

					{/* <AdvertisementSection/> */}


					<div className="mb-8 relative">

						<SemiBlueEllipseIcon className="absolute top-[-45%] right-[-15%] 2xl:w-[1500px] w-[1050px] " style={{ height: 1250 }} />
						<PinkEllipseIcon className="absolute bottom-[-40%] left-[-15%] w-[1250px] 2xl:w-[1500px] " style={{ height: 1050 }} />
						<AppointmentSteps />
					</div>

					<div className="mb-8 relative md:mx-12 2xl:mx-40">
						{/* <PinkEllipseIcon className="absolute top-[-40%]" style={{width:750, height:950}}/> */}
						<ProvidersSection />
					</div>

					<div className="mb-8">
						<WhyChooseSection />
					</div>

					<div className="mb-8 relative md:mx-12 2xl:mx-40">
						<NewArrivalSection />
					</div>

					<div className="mb-8 relative md:mx-40">
						<SemiBlueEllipseIcon className="absolute top-[-60%] 2xl:top-[-80%] right-[-30%] 2xl:right-[-40%] w-[950px] 2xl:w-[1400px] h-[950px] 2xl:h-[1200px]" />
						<PromotionSection />
					</div>

					<div className="mb-8">
						<TestimonialSection />
					</div>

					<div className="mb-8 relative">

						{/* <SemiBlueEllipseIcon className="absolute bottom-[-20%] left-1/3 -translate-x-1/2 " style={{width:750, height:950}}/> */}
						<StylecornerproSection />
					</div>

					{/* <div className="mb-8 relative">
						<ArticleSection />
						<SemiBlueEllipseIcon className="absolute top-[50%] right-0" style={{width:1550, height:950}}/>
					</div> */}

					<div className="mb-8 relative">
						<SemiBlueEllipseIcon className="absolute top-[-55%] 2xl:top-[-80%] right-[-25%] w-[1250px] 2xl:w-[1600px] h-[950px] 2xl:h-[1200px]" />
						<FAQ />
					</div>

					<div className="mb-8 relative px-5 md:px-0">
						<PinkEllipseIcon className="absolute bottom-[-70%] left-[-5px] w-[750px] 2xl:w-[1200px] h-[950px] 2xl:h-[1100px]" />
						<SubscriptionBox />
					</div>
				</div>

				<Footer />
			</div>
		</AppLayout>
	)
}
