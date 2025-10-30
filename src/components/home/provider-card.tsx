import RightArrow from 'assets/svgs/right-arrow.svg'
import { useTranslation } from 'react-i18next'
import { FaStar } from 'react-icons/fa'
import { useNavigate } from 'react-router-dom'

import { DateTime } from 'luxon'

import { getTKey } from 'utils/language'

interface ProviderCardProps {
	id: string
	imageUrl: string
	title: string
	description: string
	category: string
	created: number
	rating: number
	totalReviews: number
	zipCode: string
	city: string
}

const ProviderCard = ({
	id,
	imageUrl,
	title,
	description,
	zipCode,
	city,
	created,
	totalReviews,
	category,
	rating
}: ProviderCardProps) => {
	const navigate = useNavigate()
	const { t } = useTranslation()

	const tKey = getTKey('home')

	const isRecentCompany = DateTime.fromMillis(created).diffNow('months').months >= -1

	const truncateTitle = (title:any, limit = 20) => {
    if (title.length <= limit) return title;

    const words = title.split(" ");
    let truncated = "";

    for (let word of words) {
      // Check if adding this word exceeds the limit
      if ((truncated + (truncated ? " " : "") + word).length > limit) break;
      truncated += (truncated ? " " : "") + word;
    }

    return truncated.trim() + " ..";
  };
	return (
		<div className="w-full mx-auto flex flex-row border border-white p-4 rounded-xl shadow-2xl">
			<div className="relative overflow-hidden basis-1/3">
				<img src={imageUrl} alt={title} className="w-full h-48 md:h-48 !w-[180px] rounded-lg object-cover" />
				{isRecentCompany && (
					<div className="absolute top-0 right-0 w-[120px] h-[30px] bg-red-500 rotate-[45deg] translate-x-8 md:translate-x-8 translate-y-2 md:translate-y-3 flex items-center justify-center">
						<span className="text-white font-bold text-sm">{t(tKey('labels.new'))}</span>
					</div>
				)}
			</div>
			<div className="px-4 py-0 basis-2/3">
				<div className="flex items-center py-2">
							{/* {Array.from({ length: 5 }, (_, index) => {
								const wholeStars = Math.floor(rating)
								const isHalfStar = index === wholeStars && rating % 1 >= 0.3 && rating % 1 < 0.8
								return (
									<React.Fragment key={index}>
										{index < wholeStars ? (
											<FaStar className="size-4 shrink-0 text-[#FFB400]" />
										) : isHalfStar ? (
											<FaStarHalfAlt className="size-4 shrink-0 text-[#FFB400]" />
										) : (
											<FaRegStar className="size-4 shrink-0 text-[#FFB400]" />
										)}
									</React.Fragment>
								)
							})} */}
							<p className="ml-1 flex flex-row text-sm text-primary font-bold gap-2">
								<FaStar className="size-4 shrink-0 text-[#FF7700]" /> {Number(rating).toFixed(1)} ({totalReviews})
							</p>
						</div>
				<h2 className="text-lg md:text-xl font-semibold text-[#070027]">{truncateTitle(title)}</h2>
				<p className="text-sm py-2 !text-[#6E00B7] font-bold">
					{zipCode} {city}
				</p>
				<p
					dangerouslySetInnerHTML={{ __html: description }}
					className="text-xs line-clamp-2 md:text-sm text-gray-500 mt-1"
				/>
				<div className="flex items-center justify-between mt-4">
					<div className="flex flex-col space-y-2">
						<span className="text-[#D2998D] border-b-2 border-[#D2998D] text-xs py-1 ">
							{category}
						</span>
						
					</div>

					<button
						onClick={() => navigate(`/company-details/${id}`)}
						className="text-black p-2 md:p-3 rounded-full  focus:outline-none w-xl">
						{/* <FaArrowRight  style={{ transform: 'scaleX(4.0) scaleY(0.4)', width: '50px', height: '10px' }}/> */}
						<img  className='w-14' src={RightArrow} />
					</button>
				</div>
			</div>
		</div>
	)
}

export default ProviderCard
