import { SliderLeftArrow, SliderRightArrow } from 'assets/icons'
import AnnaClientImage from 'assets/jpgs/anna.jpg'
import LaraClientImage from 'assets/jpgs/lara.jpg'
import LiamClientImage from 'assets/jpgs/liam.jpg'
import SelinaClientImage from 'assets/jpgs/selina.jpg'
import YasminClientImage from 'assets/jpgs/yasmin.jpg'
import { useTranslation } from 'react-i18next'
import 'swiper/css'
import 'swiper/css/pagination'
import { Autoplay, Navigation, Pagination } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'
import { getTKey } from 'utils/language'



const TrustPlat = () => {
  const { i18n, t } = useTranslation()
  const tKey = getTKey('business.trustedPlatform')
  const tKey1 = getTKey('business.reviews')
  const testimonials = [
    {
      // clientImage: TestimonialClient,
      clientImage: LaraClientImage,
      clientName: 'Lara',
      // location: 'Zürich, UK',
      location: 'Zürich',
      title: t(tKey1('review1.headline')),
      content: t(tKey1('review1.text')),
      rating: 5.0
    },
    {
      clientImage: YasminClientImage,
      clientName: 'Yasmin',
      location: 'Basel',
      title: t(tKey1('review2.headline')),
      content: t(tKey1('review2.text')),
      rating: 5.0
    },
    {
      clientImage: AnnaClientImage,
      clientName: 'Anna-Lena',
      location: 'Bern',
      title: t(tKey1('review3.headline')),
      content: t(tKey1('review3.text')),
      rating: 5.0
    },
    {
      clientImage: SelinaClientImage,
      clientName: 'Selina',
      location: 'Luzern',
      title: t(tKey1('review4.headline')),
      content: t(tKey1('review4.text')),
      rating: 5.0
    },
    {
      clientImage: LiamClientImage,
      clientName: 'Liam',
      location: 'St. Gallen',
      title: t(tKey1('review5.headline')),
      content: t(tKey1('review5.text')),
      rating: 5.0
    }
  ]
  return (
    <section>
      <div className="py-[92px]">
        <div className="flex flex-col gap-8">
          <h1 className="font-bold font-sans xl:text-[58px] md:text-[45px] sm:text-[40px] text-[30px]  text-secondary"
            dangerouslySetInnerHTML={{
              __html: `${t(tKey('hero.headline'))}`
            }}
          >
          </h1>

          <div className="flex gap-6 md:items-center">
            <img src="/images/Line 1.png" alt="" className="sm:h-2 h-[6px] sm:mt-0 mt-6" />
            <span className=" text-para font-sans sm:text-[16px] text-[12px] w-[80%] ">
              {t(tKey('hero.description'))}
            </span>
          </div>
        </div>

        <Swiper
          slidesPerView={1}
          breakpoints={{
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 4 }
          }}
          spaceBetween={20}
          loop={true}
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
          }}
          pagination={{ clickable: true }}
          navigation={{
            nextEl: '.swiper-button-next-custom',
            prevEl: '.swiper-button-prev-custom',
          }}
          modules={[Pagination, Autoplay, Navigation]}
          className="max-w-6xl mx-auto testimonial-swiper pagination-swiper overflow-visible overflow-x-clip  !pb-20"
        >
          {testimonials.map((testimonial, index) => (
            <SwiperSlide key={index}>
              <div className="bg-gray-100 rounded-lg p-6 h-full flex flex-col justify-between shadow-sm">
                <div className="flex items-center mb-6">
                  <img
                    src={testimonial.clientImage}
                    alt={testimonial.clientName}
                    className="w-12 h-12 rounded-full mr-4 object-cover"
                  />
                  <div>
                    <p className="text-sm font-bold text-gray-900">{testimonial.clientName}</p>
                    <p className="text-sm text-gray-600">{testimonial.location}</p>
                  </div>
                </div>
                <h3 className="text-md font-semibold text-gray-800  h-16 mb-2">{testimonial.title}</h3>
                <p className="text-sm text-gray-700 mb-4 sm:h-40 md:h-32">{testimonial.content}</p>
                <div className="flex items-center mt-auto">
                  <div className="flex text-black-600 text-2xl space-x-1">
                    {Array(5).fill(0).map((_, i) => (
                      <span key={i}>★</span>
                    ))}
                  </div>
                  <span className="ml-2 text-sm font-semibold text-gray-800 mt-1">{testimonial.rating.toFixed(1)}</span>
                </div>
              </div>
            </SwiperSlide>
          ))}
          <div className="flex justify-center items-center gap-4 absolute w-full bottom-[-12%]">
            <button className="swiper-button-prev-custom w-10 h-10 rounded-full flex items-center justify-center text-white text-lg">
              {/* <span className="text-black">&#8592;</span> */}
              <img src={SliderLeftArrow} alt="SliderLeftArrow" />
            </button>
            <button className="swiper-button-next-custom w-10 h-10 rounded-full flex items-center justify-center text-white text-lg">
              {/* <span className="text-black">&#8594;</span> */}
              <img src={SliderRightArrow} />
            </button>
          </div>
        </Swiper>
      </div>
    </section>
  );
}

export default TrustPlat;
