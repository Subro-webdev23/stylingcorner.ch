import { useTranslation } from "react-i18next";
import { getTKey } from "utils/language";

export default function AppDownloadSection() {
  const { i18n, t } = useTranslation()
  const tKey = getTKey('business.app_section')
  return (
    <div className="w-full bg-white py-16 px-4 min-h-screen flex items-center justify-center">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-20">
          <h1 className="md:text-[58px] text-[34px] leading-[40px] font-sans font-bold text-gray-900 mb-4 mx-10 md:mx-0"
            dangerouslySetInnerHTML={{
              __html: `${t(tKey('heading'))}`
            }}
          >
          </h1>
          <p className="text-gray-700 font-sans md:block hidden">
            {t(tKey('subheading'))}
          </p>
        </div>

        {/* Main Content */}
        <div className="flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-20">
          {/* Left Section - Customer App */}
          <div className="flex lg:flex-row-reverse flex-col-reverse items-center text-center lg:text-left gap-7">
            <div className="mb-8">
              <img
                src="/images/mobile-img.png"
                alt="Customer booking app interface"
                className="lg:w-[236px] lg:h-[316px] w-auto h-auto mx-auto lg:mx-0"
                width={1200}
                height={1200}
              />
            </div>
            <div className="max-w-sm ">
              <h2 className="md:text-[38px] text-[28px] text-left leading-[100%] font-sans font-[900] text-gray-900 mb-4">
                {t(tKey('customer_app_title'))}
              </h2>
              <p className="text-gray-700 font-sans mb-6 leading-relaxed text-left mr-20 md:mr-0">
                {t(tKey('customer_app_description'))}
              </p>
              <div className="flex flex-row gap-3 lg:justify-start mb-10">
                <img
                  src="/images/apple.png"
                  alt="Download on App Store"
                  className="md:h-[50px] md:w-[145px] w-[165px] h-[62px]"
                />
                <img
                  src="/images/play-store.png"
                  alt="Get it on Google Play"
                  className="md:h-[50px] md:w-[145px] w-[165px] h-[62px]"
                />
              </div>
            </div>
          </div>

          {/* Right Section - Business App */}
          <div className="flex lg:flex-row-reverse flex-col-reverse items-center text-center lg:text-left">
            <div className="mb-8 relative">
              <img
                src="/images/mobile-img-2.png"
                alt="Business management app interface"
                className="lg:w-[350px] lg:h-[380px] w-auto h-auto mx-auto lg:mx-0 relative md:top-9"
                width={1000}
                height={1000}
              />
            </div>
            <div className="max-w-sm">
              <h2 className="md:text-[38px] text-[28px] text-left leading-[100%] font-sans font-[900] text-gray-900 mb-4">
                {t(tKey('business_app_title'))}
              </h2>
              <p className="text-gray-700 font-sans mb-6 leading-relaxed text-left mr-20 md:mr-0">
                {t(tKey('business_app_description'))}
              </p>
              <div className="flex flex-row gap-3 lg:justify-start mb-10">
                <img
                  src="/images/apple.png"
                  alt="Download on App Store"
                  className="md:h-[50px] md:w-[145px] w-[165px] h-[62px]"
                />
                <img
                  src="/images/play-store.png"
                  alt="Get it on Google Play"
                  className="md:h-[50px] md:w-[145px] w-[165px] h-[62px]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
