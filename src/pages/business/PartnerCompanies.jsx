import { useTranslation } from "react-i18next";
import { getTKey } from "utils/language";

const PartnerCompanies = () => {
  const { i18n, t } = useTranslation()
  const tKey = getTKey('business.hero')
  return (
    <div className="pt-20">
      <div className="flex flex-col sm:gap-20 gap-14">
        <p className="text-center font-sans text-[14px] px-4 sm:text-[18px]">
          {t(tKey('ratingText'))}
        </p>
        <div className="">
          <h2 className="xl:text-[38px] text-[32px] text-center font-sans font-semibold">
            130,000+
          </h2>
          <p className="xl:text-[18px] text-[14px] text-center  font-sans">
            {t(tKey('companiesCount'))}
          </p>
        </div>
        <div className="max-w-[1100px] z-[20] mx-auto px-2 grid lg:grid-cols-3 sm:grid-cols-2 grid-cols-1 justify-center xl:gap-36 gap-26">

          <div className="">
            <h2 className="xl:text-[38px] text-[32px] text-center font-sans font-semibold">
              450,000+
            </h2>
            <p className="xl:text-[18px] text-[14px] font-sans text-center">
              450,000+
            </p>
          </div>
          <div className="">
            <h2 className="xl:text-[38px] text-[32px] text-center font-sans font-semibold">
              1 Billion+
            </h2>
            <p className="xl:text-[18px] text-[14px] text-center font-sans">
              {t(tKey('styleCount'))}
            </p>
          </div>
          <div className="">
            <h2 className="xl:text-[38px] text-[32px] text-center font-sans font-semibold">
              120+
            </h2>
            <p className="xl:text-[18px] text-[14px] font-sans text-center">
              {t(tKey('countryCount'))}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PartnerCompanies;