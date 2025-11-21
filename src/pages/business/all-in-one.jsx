import { useTranslation } from "react-i18next";
import { getTKey } from "utils/language";

function AllInOne() {
  const { i18n, t } = useTranslation()
  const tKeyHero = getTKey('business.allInOne.hero')
  const tKeyPoints1 = getTKey('business.allInOne.points.point1')
  const tKeyPoints2 = getTKey('business.allInOne.points.point2')
  return (
    <div className="max-w-[1440px] mx-auto px-6">
      <div className="flex lg:flex-row flex-col xl:gap-30 lg:gap-16  gap-10  py-[92px] ">

        <div className="">
          <div className="flex flex-col gap-4">
            <h1 className="font-bold font-sans  xl:text-[58px] lg:text-[50px] sm:text-[45px] text-[32px]  text-secondary"

              dangerouslySetInnerHTML={{
                __html: `${t(tKeyHero('headline'))}`
              }}
            >
            </h1>

            <p className="text-para font-sans xl:text-[18px] sm:text-[14px] text-[12px]">
              {t(tKeyHero('subheadline'))}
            </p>
          </div>

          <div className="pt-10">
            <div className="border-l-4 xl:px-6 px-2 border-[#6E00B7] xl:h-[75px] h-[50px] flex flex-col xl:w-[530px] sm:w-[480px]">
              <h2 className="xl:text-[20px] sm:text-[18px] text-[14px] font-sans font-semibold">{t(tKeyPoints1('title'))}</h2>
              <p className="text-para  xl:text-[16px] sm:text-[14px] text-[12px]">{t(tKeyPoints1('description'))}</p>
            </div>
          </div>
          <div className="pt-10">
            <div className="border-l-4 xl:px-6 px-2 border-[#6E00B7] xl:h-[75px] h-[50px] flex flex-col xl:w-[529px] sm:w-[480px]">
              <h2 className="xl:text-[20px] sm:text-[18px] text-[14px] font-sans font-semibold">{t(tKeyPoints2('title'))}</h2>
              <p className="text-para  xl:text-[16px] sm:text-[14px] text-[12px]">{t(tKeyPoints2('description'))}</p>
            </div>
          </div>

        </div>

        <div className="flex gap-6 justify-center items-center ">
          <img src="/images/Frame 112.png" alt="" className="lg:h-[430px] md:h-[400px] sm:h-[350px] h-[250px]" />
          <img src="/images/Frame 36.png" alt="" className="lg:h-[480px] md:h-[450px] sm:h-[400px] h-[320px] " />
        </div>
      </div>
    </div>
  );
}

export default AllInOne;
