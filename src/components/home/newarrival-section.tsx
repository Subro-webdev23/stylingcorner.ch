import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { Category1, SliderLeftArrow, SliderRightArrow } from 'assets/icons';
import companyService from 'services/company-service';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { Autoplay, Navigation, Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import { getTKey } from 'utils/language';
import ProviderCard from './provider-card';

const NewArrivalSection = () => {
	const { t } = useTranslation()

	const tKey = getTKey('home')

	const [companies, setCompanies] = useState<SearchResult[]>([])

	useEffect(() => {
		companyService
			.searchCompanies(undefined, undefined, undefined, 1, true, undefined, true)
			.then(res => setCompanies(res.data))
	}, [])

	return (
		<section className="py-12 px-4">
			<div className="text-center mb-10 px-10 md:px-0">
				<h1 className="text-[32px] md:text-[40px] font-bold text-[#070027] mb-4 leading-tight">
					<span
						className=""
						dangerouslySetInnerHTML={{
							__html: `${t(tKey('headings.newArrival'))}`
						}}
					></span>
				</h1>
				{/* <h5 className="text-[#D2998D] whitespace-nowrap font-semibold italic text-lg mb-4">
					{t(tKey('labels.trusted'))}
				</h5> */}
				<p className="text-md md:text-md text-gray-600 mb-10">{t(tKey('labels.newArrival'))}</p>
			</div>

			<div className="my-10">
      <Swiper
        slidesPerView={1}
        spaceBetween={24}
        loop={true}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
				breakpoints={{
					768: { slidesPerView: 2 },
					1024: { slidesPerView: 3 }
				}}
				pagination={{ clickable: true }}
        navigation={{
					nextEl: '.swiper-button-next-custom',
					prevEl: '.swiper-button-prev-custom',
				}}
        modules={[Pagination, Autoplay, Navigation]}
        className="swiper-container pagination-swiper overflow-visible overflow-x-clip !pb-20"
      >
        {companies?.slice(0, 9).map(company => (
          <SwiperSlide key={company._id}>
            <ProviderCard
              id={company._id}
              city={company.city}
              zipCode={company.zip}
              imageUrl={company.slider_url ?? company.gallery[0] ?? Category1}
              title={company.company_name}
              totalReviews={company.total_reviews}
              description={company.about_company}
              category={company.company_type[0]}
              created={company.created}
              rating={company.average_rating}
            />
          </SwiperSlide>
        ))}

				<div className="flex justify-center items-center gap-4 absolute w-full bottom-[-15%]">
						<button className="swiper-button-prev-custom w-10 h-10 rounded-full flex items-center justify-center text-white text-lg">
							{/* <span className="text-black">&#8592;</span> */}
							<img src={SliderLeftArrow} alt="SliderLeftArrow" />
						</button>
						<button className="swiper-button-next-custom w-10 h-10 rounded-full flex items-center justify-center text-white text-lg">
							{/* <span className="text-black">&#8594;</span> */}
							<img src={SliderRightArrow} />
						</button>
				</div>
        
        {/* Navigation Controls */}
        {/* <div className="swiper-button-next absolute top-1/2 right-0 transform -translate-y-1/2 z-10 cursor-pointer">
          <img src={RightArrow}/>
        </div>
        <div className="swiper-button-prev absolute top-1/2 left-0 transform -translate-y-1/2 z-10 cursor-pointer">
          <img src={RightArrow}/>
        </div> */}
      </Swiper>
			
    </div>

			{/* <div className="grid grid-cols-1 gap-y-10 gap-x-24 md:grid-cols-2 lg:grid-cols-3 max-w-7xl mx-auto">
				{companies?.slice(0, 9).map(company => (
					<ProviderCard
						key={company._id}
						id={company._id}
						city={company.city}
						zipCode={company.zip}
						imageUrl={company.slider_url ?? company.gallery[0] ?? Category1}
						title={company.company_name}
						totalReviews={company.total_reviews}
						description={company.about_company}
						category={company.company_type[0]}
						created={company.created}
						rating={company.average_rating}
					/>
				))}
			</div> */}
		</section>
	)
}

export default NewArrivalSection
