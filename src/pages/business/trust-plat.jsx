import { SliderLeftArrow, SliderRightArrow } from 'assets/icons'
import AnnaClientImage from 'assets/jpgs/anna.jpg'
import LaraClientImage from 'assets/jpgs/lara.jpg'
import LiamClientImage from 'assets/jpgs/liam.jpg'
import SelinaClientImage from 'assets/jpgs/selina.jpg'
import YasminClientImage from 'assets/jpgs/yasmin.jpg'
import 'swiper/css'
import 'swiper/css/pagination'
import { Autoplay, Navigation, Pagination } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'

const testimonials = [
  {
    // clientImage: TestimonialClient,
    clientImage: LaraClientImage,
    clientName: 'Lara',
    // location: 'Zürich, UK',
    location: 'Zürich',
    title: 'Schnell & stressfrei buchen!',
    content: 'Ich liebe es, wie einfach und schnell ich über Styling Corner meinen Coiffeur-Termin finde. Kein Anrufen, kein Warten – einfach online buchen und fertig! Die Erinnerungsfunktion ist auch super praktisch.',
    rating: 5.0
  },
  {
    clientImage: YasminClientImage,
    clientName: 'Yasmin',
    location: 'Basel',
    title: 'Mein Beauty-Kompass für neue Studios',
    content: 'Endlich eine Plattform, auf der ich verschiedene Beauty-Studios vergleichen und direkt buchen kann! Ich habe schon so viele tolle neue Anbieter entdeckt – Styling Corner ist mein persönlicher Beauty-Guide.',
    rating: 5.0
  },
  {
    clientImage: AnnaClientImage,
    clientName: 'Anna-Lena',
    location: 'Bern',
    title: 'Alles in einer App – ich bin begeistert',
    content: 'Ich buche meine Maniküre, Massage und Gesichtsbehandlung inzwischen nur noch über Styling Corner. Alles geht schnell, übersichtlich und ich weiß, dass die Studios top bewertet sind.',
    rating: 5.0
  },
  {
    clientImage: SelinaClientImage,
    clientName: 'Selina',
    location: 'Luzern',
    title: 'Nie wieder Termine vergessen',
    content: 'Früher habe ich meine Termine ständig vergessen – jetzt bekomme ich eine Erinnerung direkt aufs Handy. Super organisiert, stylisches Design, und ich finde immer spontan noch einen freien Termin.',
    rating: 5.0
  },
  {
    clientImage: LiamClientImage,
    clientName: 'Liam',
    location: 'St. Gallen',
    title: 'Auch unterwegs den perfekten Salon finden',
    content: 'Ich bin viel unterwegs – dank Styling Corner finde ich auch in anderen Städten sofort gute Salons. Das spart mir mega viel Zeit und Stress. Absolute Empfehlung!',
    rating: 5.0
  }
]

const TrustPlat = () => {

  return (
    <section>
      <div className="py-[92px]">
        <div className="flex flex-col gap-8">
          <h1 className="font-bold font-sans xl:text-[58px] md:text-[45px] sm:text-[40px] text-[30px]  text-secondary">
            The{" "}
            <span className="text-primary font-serif italic">
              Trusted Platform
            </span> {" "}
            For Beauty Professionals
          </h1>

          <div className="flex gap-6 md:items-center">
            <img src="/images/Line 1.png" alt="" className="sm:h-2 h-[6px] sm:mt-0 mt-6" />
            <span className=" text-para font-sans sm:text-[16px] text-[12px] w-[80%] ">
              Earning the top spot in the industry takes more than just great
              software—it takes a commitment to excellence. Our powerful
              booking tools and seamless user experience have made us the
              preferred choice for salons and spas worldwide. Explore
              some of our amazing partners and see why they trust us to power
              their business.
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
