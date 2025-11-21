import { ArrowRight } from "lucide-react";
import { useTranslation } from 'react-i18next';
import { Link, useNavigate } from "react-router-dom";
import { getTKey } from 'utils/language';

function OnePlatform() {
  const { i18n, t } = useTranslation()
  const tKey = getTKey('business.onePlatform')
  const tKey2 = getTKey('business.businessName')
  const navigate = useNavigate();
  const Images = [
    {
      src: "/images/p1.jpg",
      name: t(tKey2('name')),
      href: "/search-results",
    },
    {
      src: "/images/p2.jpg",
      name: t(tKey2('name1')),
      href: "/search-results",
    },
    {
      src: "/images/p3.jpg",
      name: t(tKey2('name2')),
      href: "/search-results",
    },
    {
      src: "/images/p4.jpg",
      name: t(tKey2('name3')),
      href: "/search-results",
    },
    {
      src: "/images/p5.jpg",
      name: t(tKey2('name4')),
      href: "/search-results",
    },
    {
      src: "/images/p6.jpg",
      name: t(tKey2('name5')),
      href: "/search-results",
    },
    {
      src: "/images/p7.jpg",
      name: t(tKey2('name6')),
      href: "/search-results",
    },
    {
      src: "/images/p8.jpg",
      name: t(tKey2('name7')),
      href: "/search-results",
    },
    {
      src: "/images/p9.jpg",
      name: t(tKey2('name8')),
      href: "/search-results",
    },
    {
      src: "/images/p10.jpg",
      name: t(tKey2('name9')),
      href: "/search-results",
    },
    {
      src: "/images/p11.jpg",
      name: t(tKey2('name10')),
      href: "/search-results",
    },
    {
      src: "/images/p12.jpg",
      name: t(tKey2('name11')),
      href: "/search-results",
    },
  ];
  return (
    <section>
      <div className="py-[98px]">
        <div className="flex flex-col items-center max-w-[900px] mx-auto gap-6">
          <h1 className="font-bold font-sans text-center text-secondary xl:text-[58px] md:text-[45px] sm:text-[38px] text-[30px]">
            {t(tKey('title1'))}.{"  "}
            <span className="font-serif italic text-primary">
              {t(tKey('title2'))}
            </span>
          </h1>

          <p className="text-para font-sans sm:text-[18px] text-[12px] text-center ">
            {t(tKey('subtitle'))}
          </p>

          <Link to="https://pro.stylingcorner.ch/join">
            <button className="bg-primary text-white sm:w-[225px] w-[150px] sm:h-[54px] h-[36px] text-[12px]">
              {t(tKey('button'))}
            </button>
          </Link>
        </div>

        <div className="pt-20">
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-8">
            {Images.map((image, index) => (
              <div
                className="overflow-hidden cursor-pointer shadow-lg one-box relative rounded-xl group sm:h-[330px] h-[250px] border-b-5 border-purple-700"
                key={index}
              >
                <div className="absolute inset-0 transition-all duration-500 ease-in-out">
                  <img
                    key={index}
                    src={image.src}
                    alt={`Platform Image ${index + 1}`}
                    className="sm:h-[330px] h-[250px] rounded-xl shadow-lg object-cover w-full object-center transition-all duration-500 one-img ease-in-out group-hover:object-left"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                </div>

                <div className="absolute bottom-4 left-4 transition-opacity duration-300 ease-in-out group-hover:opacity-0 ">
                  <h3 className="text-white font-semibold text-center sm:text-[20px] text-[11px]">
                    {image.name}
                  </h3>
                </div>

                <div className="absolute  bottom-4 left-4 right-4 opacity-0 transition-all duration-300 ease-in-out group-hover:opacity-100">
                  <div
                    onClick={() => navigate(image.href)}
                    className="bg-purple-600 opacity-80  rounded-full px-4 py-3 flex items-center justify-between transform translate-y-full transition-transform duration-500 ease-out group-hover:translate-y-0">
                    <h3 className="text-white font-semibold sm:text-lg text-[12px]">{image.name}</h3>
                    <div className="bg-white rounded-full sm:p-2 p-1">
                      <ArrowRight className="sm:w-4 sm:h-4 h-2 w-2 text-purple-600" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default OnePlatform;
