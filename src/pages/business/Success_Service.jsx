import { useTranslation } from "react-i18next";
import { getTKey } from "utils/language";

const SuccessServicesSection = () => {
  const { i18n, t } = useTranslation()
  const tKey = getTKey('business.support')
  return (
    <div className="bg-gradient-to-br from-cuspurple-100 to-cuspurple-200 py-[92px] relative overflow-hidden">
      {/* Decorative dotted line */}

      <section className="">
        {/* Header */}
        <div className="md:mb-16 mb-8">
          <h2 className="md:text-[58px] text-[34px] md:leading-[67px] leading-[40px] font-bold text-gray-900 mb-4 font-sans"

            dangerouslySetInnerHTML={{
              __html: `${t(tKey('hero.headline'))}`
            }}
          >
          </h2>
          <p className="text-gray-600 text-[16px] font-sans leading-[100%]">
            {t(tKey('hero.subheadline'))}
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 md:gap-10 gap-20 py-2 md:mt-32">
          {/* Personal Support Manager */}
          <div className="rounded-2xl md:mb-5 mr-4">
            <h3 className="text-xl font-bold text-gray-900 mb-4 font-sans">
              {t(tKey('sections.section1.title'))}
            </h3>
            <p className="text-gray-600 leading-[100%] text-[16px] font-sans">
              {t(tKey('sections.section1.description'))}
            </p>
          </div>

          {/* Brand Assistance */}
          <div className="rounded-2xl md:mb-5">
            <h3 className="text-xl font-bold text-gray-900 mb-4 font-sans">
              {t(tKey('sections.section2.title'))}
            </h3>
            <p className="text-gray-600 leading-[100%] text-[16px] font-sans">
              {t(tKey('sections.section2.description'))}
            </p>
          </div>

          {/* 24/7 Priority Support */}
          <div className="rounded-2xl md:mb-5">
            <h3 className="text-xl font-bold text-gray-900 mb-4 font-sans">
              {t(tKey('sections.section3.title'))}
            </h3>
            <p className="text-gray-600 leading-[100%] text-[16px] font-sans">
              {t(tKey('sections.section3.description'))}
            </p>
          </div>

          {/* Easy Data Migration */}
          <div className="rounded-2xl mr-4">
            <h3 className="text-xl font-bold text-gray-900 mb-4 font-sans">
              {t(tKey('sections.section4.title'))}
            </h3>
            <p className="text-gray-600 leading-[100%] text-[16px] font-sans">
              {t(tKey('sections.section4.description'))}
            </p>
          </div>

          {/* Custom Solutions */}
          <div className="rounded-2xl">
            <h3 className="text-xl font-bold text-gray-900 mb-4 font-sans">
              {t(tKey('sections.section5.title'))}
            </h3>
            <p className="text-gray-600 leading-[100%] text-[16px] font-sans ">
              {t(tKey('sections.section5.description'))}
            </p>
          </div>

          {/* Expert Advice */}
          <div className="rounded-2xl font-sans">
            <h3 className="text-xl font-bold text-gray-900 mb-4">
              {t(tKey('sections.section6.title'))}
            </h3>
            <p className="text-gray-600 leading-[100%] text-[16px]">
              {t(tKey('sections.section6.description'))}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default SuccessServicesSection;
