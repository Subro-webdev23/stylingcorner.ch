import { useTranslation } from "react-i18next";
import { getTKey } from "utils/language";

function LeadPlat() {
  const { i18n, t } = useTranslation()
  const tKeyHero = getTKey('business.leadPlatform.hero')
  const tKeyPoint1 = getTKey('business.leadPlatform.points.point1')
  const tKeyPoint2 = getTKey('business.leadPlatform.points.point2')
  const tKeyPoint3 = getTKey('business.leadPlatform.points.point3')
  return (
    <section className="">
      <div className="flex lg:flex-row flex-col-reverse gap-10 py-[92px] justify-between">
        <div className="flex gap-6 justify-center items-center">
          <img src="/images/frame.png" alt="" className="lg:h-[500px] md:h-[450px] sm:h-[400px] h-[320px]" />
          <img
            src="/images/Frame 113.png"
            alt=""
            className="lg:h-[450px] md:h-[400px] sm:h-[350px] h-[250px]"
          />
        </div>
        <div className="md:w-[50%] flex flex-col justify-center">
          <div className="flex flex-col gap-4">
            <h1 className="font-bold font-sans xl:text-[58px] sm:text-[45px] text-[32px]  text-secondary"

              dangerouslySetInnerHTML={{
                __html: `${t(tKeyHero('headline'))}`
              }}

            >

            </h1>

            <p className=" text-para font-sans xl:text-[16px] sm:text-[14px] text-[12px]">
              {t(tKeyHero('subheadline'))}
            </p>
          </div>

          <div className="pt-10">
            <div className="border-l-4 xl:px-6 px-2 border-[#6E00B7] xl:h-[75px] h-[50px] flex flex-col xl:w-[529px] sm:w-[480px]">
              <h2 className="xl:text-[20px] sm:text-[18px] text-[14px] font-sans font-semibold">
                {t(tKeyPoint1('title'))}
              </h2>
              <p className="text-para xl:text-[16px] sm:text-[14px] text-[12px]">
                {t(tKeyPoint1('description'))}
              </p>
            </div>
          </div>
          <div className="pt-10">
            <div className="border-l-4 xl:px-6 px-2 border-[#6E00B7] xl:h-[75px] h-[50px] flex flex-col xl:w-[529px] sm:w-[480px]">
              <h2 className="xl:text-[20px] sm:text-[18px] text-[14px] font-sans font-semibold">
                {t(tKeyPoint2('title'))}
              </h2>
              <p className="text-para xl:text-[16px] sm:text-[14px] text-[12px]">
                {t(tKeyPoint2('description'))}
              </p>
            </div>
          </div>
          <div className="pt-10">
            <div className="border-l-4 xl:px-6 px-2 border-[#6E00B7] xl:h-[75px] h-[50px] flex flex-col xl:w-[529px] sm:w-[480px]">
              <h2 className="xl:text-[20px] sm:text-[18px] text-[14px] font-sans font-semibold">
                {t(tKeyPoint3('title'))}
              </h2>
              <p className="text-para xl:text-[16px] sm:text-[14px] text-[12px]">
                {t(tKeyPoint3('description'))}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default LeadPlat;
