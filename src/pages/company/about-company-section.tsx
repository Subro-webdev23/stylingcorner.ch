import clsx from 'clsx';
import { DateTime } from 'luxon';
import React, { RefObject } from 'react';

interface ContactDetail {
  link?: string
  icon: string   // icon can be a URL or React component
  detail: string | undefined       // in case detail is undefined (like when company?.phone is undefined)
}

interface FAQ {
  _id: string
  question_en: string
  question_de: string
  answer_en: string
  answer_de: string
}

interface Schedule {
  type: string
  start?: any
  end?: any
  pause_start?: any
  pause_end?: any
}

interface AboutCompanySectionProps {
  company: any
  contactDetails: ContactDetail[]
  faqs: FAQ[]
  mappedSchedule: { [day: number]: Schedule }
  appLanguage: string
  t: (key: string) => string
  tKey: (key: string) => string
  days: string[]
  currentDay: string
  isCompanyOpen: boolean
  aboutCompanyRef: RefObject<HTMLParagraphElement>
  faqsRef: RefObject<HTMLDivElement>
  expanded: boolean
  setExpanded: React.Dispatch<React.SetStateAction<boolean>>
  isEllipsisVisible: boolean
  showWeekSchedule: boolean
  setShowWeekSchedule: React.Dispatch<React.SetStateAction<boolean>>
  NavigationIcon: string
  ClockIcon: string
  Language: { EN: string; DE: string }
}

const AboutCompanySection: React.FC<AboutCompanySectionProps> = ({
  company,
  contactDetails,
  faqs,
  mappedSchedule,
  appLanguage,
  t,
  tKey,
  days,
  currentDay,
  isCompanyOpen,
  aboutCompanyRef,
  faqsRef,
  expanded,
  setExpanded,
  isEllipsisVisible,
  showWeekSchedule,
  setShowWeekSchedule,
  NavigationIcon,
  ClockIcon,
  Language
}) => {
  const todayIndex = DateTime.now().weekday === 7 ? 0 : DateTime.now().weekday;
  const todaySchedule = mappedSchedule[todayIndex];

  const formatSchedule = (schedule: Schedule) => {
    if (!schedule) return t(tKey('closed'));

    // if (schedule.type === '24') return t(tKey('open'));
    // if (schedule.type === 'Closed') return t(tKey('closed'));

    // const start = DateTime.fromObject(schedule.start).toFormat('hh:mm a');
    // const pauseStart = DateTime.fromObject(schedule.pause_start).toFormat('hh:mm a');
    // const pauseEnd = DateTime.fromObject(schedule.pause_end).toFormat('hh:mm a');
    // const end = DateTime.fromObject(schedule.end).toFormat('hh:mm a');

    const start = DateTime.fromObject(schedule.start).toFormat('HH:mm');
    const pauseStart = DateTime.fromObject(schedule.pause_start).toFormat('HH:mm');
    const pauseEnd = DateTime.fromObject(schedule.pause_end).toFormat('HH:mm');
    const end = DateTime.fromObject(schedule.end).toFormat('HH:mm');

    const hasPause = !DateTime.fromObject(schedule.pause_start).equals(DateTime.fromObject(schedule.pause_end));

    return hasPause
      ? `${start} - ${pauseStart} | ${pauseEnd} - ${end}`
      : `${start} - ${end}`;
  };

  return (
    <div className="flex rounded-b-3xl shrink-0 overflow-hidden flex-col max-lg:hidden basis-[30%] border border-[#CFD8DC] rounded-3xl">
      <div className="relative flex items-end md:items-center justify-center md:justify-end">
        <iframe
          loading="lazy"
          className="w-full rounded-t-3xl h-96"
          src={company?.google_iframe}></iframe>
      </div>

      <div className="flex flex-row gap-6 p-5">
        {/* Opening Hours */}
        <div className="flex flex-1 flex-col gap-2.5">
          <h3 className="text-primary text-md font-domine font-bold p-3">{t(tKey('openingHours'))}</h3>
          {/* <div className="flex items-center gap-2.5">
            <img loading="lazy" src={ClockIcon} className="size-[28px]" />
            <h3 className="text-primary">{DateTime.now().setLocale(appLanguage).weekdayLong}</h3>
            <p className={clsx(!isCompanyOpen ? 'text-[#EF3364]' : 'text-[#4CAF50]')}>
              {formatSchedule(todaySchedule)}
            </p>
          </div> */}

          {/* {showWeekSchedule && ( */}
            <div className="flex flex-col rounded-xl gap-2.5">
              {Array.from({ length: 7 }, (_, i) => {
                const dayIdx = i === 6 ? 0 : i + 1;
                const schedule = mappedSchedule[dayIdx];
                const isToday = days[dayIdx] === currentDay;
                return (
                  <div
                    key={dayIdx}
                    className={clsx('flex items-center gap-1.5 rounded-full', isToday ? 'bg-white' : '')}>
                    <span className="px-3 w-14 mr-10">{days[dayIdx]}</span>
                    <div className="px-2 py-1.5">
                      <span className="text-sm text-[#6E00B7]">{formatSchedule(schedule)}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          {/* )} */}

          {/* <p
            onClick={() => setShowWeekSchedule(prev => !prev)}
            className="cursor-pointer flex items-center gap-2.5 text-sm text-[#5964D3]">
            {showWeekSchedule ? t(tKey('showLess')) : t(tKey('showAllWeek'))}
            {showWeekSchedule ? (
              <ChevronUpIcon className="size-[18px]" />
            ) : (
              <ChevronDownIcon className="size-[18px]" />
            )}
          </p> */}
        </div>
        <div className='flex-1'>
          <h3 className="text-primary text-md font-domine font-bold p-3">Additional Information</h3>
          <div className="flex items-start gap-2.5 bg-[#DBDBDB] rounded-md h-32 px-3">
            <p className='text-gray-500'>
              Instant Confirmation
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutCompanySection;
