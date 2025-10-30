import { useEffect, useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, useNavigate } from 'react-router-dom'

import clsx from 'clsx'
import { DateTime } from 'luxon'

import { NavigationIcon } from 'assets/icons'
import { Button } from 'components/app/button'
import companyService from 'services/company-service'
import { isOpen } from 'utils/date'
import { getTKey } from 'utils/language'

interface SearchResultCardProps {
	id: string
	image: string
	name: string
	description: string
	location: string
	categories: string[]
}

export const SearchResultCard = ({
	id,
	image,
	location,
	name,
	description,
	categories
}: SearchResultCardProps) => {
	const navigate = useNavigate()
	const { t } = useTranslation()
	const tKey = getTKey('search')

	const [companySchedule, setCompanySchedule] = useState<Schedule[]>([])

	useEffect(() => {
		if (id) {
			companyService.getSchedule(id).then(res => setCompanySchedule(res))
		}
	}, [id])

	const mappedSchedule = useMemo(() => {
		let mappedScheduleByDays = [] as { [day: number]: Schedule }
		for (const schedule of companySchedule ?? []) {
			mappedScheduleByDays[schedule.day] = schedule
		}
		return mappedScheduleByDays
	}, [companySchedule])

	const isCompanyOpen =
		mappedSchedule[DateTime.now().weekday === 7 ? 0 : DateTime.now().weekday]?.type !== 'Closed' &&
		(mappedSchedule[DateTime.now().weekday === 7 ? 0 : DateTime.now().weekday]
			? mappedSchedule[DateTime.now().weekday === 7 ? 0 : DateTime.now().weekday]?.type === '24' ||
				isOpen(
					DateTime.fromObject(
						mappedSchedule[DateTime.now().weekday === 7 ? 0 : DateTime.now().weekday].start
					),
					DateTime.fromObject(
						mappedSchedule[DateTime.now().weekday === 7 ? 0 : DateTime.now().weekday].end
					)
				)
			: false)

	return (
		<div
			onClick={() => navigate(`/company-details/${id}`)}
			className="lg:p-6 p-3 lg:mx-auto max-w-[1286px] cursor-pointer flex justify-between card-shadow rounded-xl">
			<div className="flex gap-x-3.5 lg:gap-x-5 max-lg:grow">
				<img
					src={image}
					className="lg:h-[59px] lg:min-w-[63px] lg:max-w-[63px] h-[99px] min-w-[100px] max-w-[100px] sm:min-w-[107px] sm:max-w-[107px] rounded-lg object-cover"
				/>
				<div className="flex flex-col gap-y-4 max-lg:w-full">
					<div className="flex flex-col lg:gap-y-2 gap-y-0.5">
						<h2 className="lg:text-lg text-sm text-primary font-semibold lg:font-bold max-lg:text-ellipsis max-lg:overflow-hidden max-lg:line-clamp-1">
							{name}
						</h2>
						<div className="flex lg:hidden">
							{categories.map((category, index) => (
								<div key={category} className="text-secondary text-xs">
									{index > 0 && ', '}
									{category}
								</div>
							))}
						</div>
						<p className="max-lg:hidden line-clamp-1 text-ellipsis overflow-hidden text-secondary">
							{description}
						</p>
					</div>
					<div className="flex max-lg:justify-between lg:gap-x-8 items-center">
						<div className="flex gap-x-1 lg:gap-x-2 items-center">
							<svg
								xmlns="http://www.w3.org/2000/svg"
								width="24"
								height="24"
								viewBox="0 0 24 24"
								fill="none">
								<path
									d="M15.4731 16.5269L16.5269 15.4731L12.75 11.6959V6.99998H11.25V12.3038L15.4731 16.5269ZM12.0016 21.5C10.6877 21.5 9.45268 21.2506 8.29655 20.752C7.1404 20.2533 6.13472 19.5765 5.2795 18.7217C4.42427 17.8669 3.74721 16.8616 3.24833 15.706C2.74944 14.5504 2.5 13.3156 2.5 12.0017C2.5 10.6877 2.74933 9.45268 3.248 8.29655C3.74667 7.1404 4.42342 6.13472 5.27825 5.2795C6.1331 4.42427 7.13834 3.74721 8.29398 3.24833C9.44959 2.74944 10.6844 2.5 11.9983 2.5C13.3122 2.5 14.5473 2.74933 15.7034 3.248C16.8596 3.74667 17.8652 4.42342 18.7205 5.27825C19.5757 6.1331 20.2527 7.13834 20.7516 8.29398C21.2505 9.44959 21.5 10.6844 21.5 11.9983C21.5 13.3122 21.2506 14.5473 20.752 15.7034C20.2533 16.8596 19.5765 17.8652 18.7217 18.7205C17.8669 19.5757 16.8616 20.2527 15.706 20.7516C14.5504 21.2505 13.3156 21.5 12.0016 21.5ZM12 20C14.2166 20 16.1041 19.2208 17.6625 17.6625C19.2208 16.1041 20 14.2166 20 12C20 9.78331 19.2208 7.89581 17.6625 6.33748C16.1041 4.77914 14.2166 3.99998 12 3.99998C9.78331 3.99998 7.89581 4.77914 6.33748 6.33748C4.77914 7.89581 3.99998 9.78331 3.99998 12C3.99998 14.2166 4.77914 16.1041 6.33748 17.6625C7.89581 19.2208 9.78331 20 12 20Z"
									fill={isCompanyOpen ? '#4CAF50' : '#D61227'}
								/>
							</svg>
							<span
								className={clsx(
									'lg:text-sm text-xs whitespace-nowrap font-semibold',
									isCompanyOpen ? 'text-[#4CAF50]' : 'text-[#D61227]'
								)}>
								{isCompanyOpen ? t(tKey('opened')) : t(tKey('closed'))}
							</span>
						</div>
						<Button className="lg:hidden max-lg:py-2 max-lg:px-0 max-lg:text-[10px] font-bold w-20">
							{t(tKey('appointment'))}
						</Button>
						<Link
							onClick={event => event.stopPropagation()}
							className="max-lg:hidden"
							to={location}
							target="_blank">
							<div className="flex gap-x-3 items-center cursor-pointer">
								<img src={NavigationIcon} />
								<p className="text-primary font-semibold">{t(tKey('directions'))}</p>
							</div>
						</Link>
					</div>
					<div className="max-lg:hidden flex items-center gap-x-3.5">
						{categories.map(category => (
							<div
								key={category}
								className="flex px-3 py-0.5 items-center bg-[#D3E3F14D] text-secondary rounded-full">
								{category}
							</div>
						))}
					</div>
				</div>
			</div>
			<div className="flex flex-col max-lg:hidden justify-end items-end">
				<button
					onClick={() => navigate(`/company-details/${id}`)}
					className="px-4 py-2 border whitespace-nowrap border-primary rounded flex justify-center items-center text-primary font-bold">
					{t(tKey('appointment'))}
				</button>
			</div>
		</div>
	)
}
