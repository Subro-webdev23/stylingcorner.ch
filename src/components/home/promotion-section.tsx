import { useTranslation } from 'react-i18next'

import {
	App2Image,
	AppleAppStore,
	GooglePlayStore,
	SmallAppStoreIcon,
	SmallPlayStoreIcon
} from 'assets/icons'
import useIsMobile from 'hooks/useIsMobile'
import { getTKey } from 'utils/language'

const PromotionSection = () => {
	const isMobile = useIsMobile()
	const { t } = useTranslation()

	const tKey = getTKey('home')

	return (
		<section className="w-6xl mx-auto max-w-6xl flex flex-col gap-8 py-12 px-4 md:px-0 md:gap-[100px] md:justify-center md:items-stretch">
			{/* First Card */}
			<div className="md:grid max-md:flex max-md:flex-col gap-10 w-full overflow-hidden md:grid-cols-2 items-center justify-center md:gap-12">
				
				<div className="flex flex-col gap-10 md:gap-12">
					<div className="flex flex-col gap-[22px]">
						<h1 className="text-primary max-md:text-center font-bold text-[32px] md:text-[40px] leading-tight">
							<span
							className="text-md max-md:text-center text-primary"
							dangerouslySetInnerHTML={{ __html: t(tKey('headings.downloadAndDiscover')) }}
						/>
						</h1>
						<p
							className="text-md max-md:text-center text-primary"
							dangerouslySetInnerHTML={{ __html: t(tKey('labels.mobileApp')) }}
						/>
					</div>
					<div className="flex items-center gap-5 w-full md:gap-6">
						<img
							src={isMobile ? SmallPlayStoreIcon : GooglePlayStore}
							alt="Google Play"
							className="md:w-[231px] max-md:max-w-[190px] w-full h-[50px] md:h-[70px] rounded-md"
						/>
						<img
							src={isMobile ? SmallAppStoreIcon : AppleAppStore}
							alt="App Store"
							className="md:w-[231px] max-md:max-w-[190px] w-full h-[47px] md:h-[67px] rounded-md"
						/>
					</div>
				</div>
				<img src={App2Image} className="w-full md:hidden object-cover" />
				<img src={App2Image} className="w-full p-8 max-md:hidden object-cover" />
			</div>

		</section>
	)
}

export default PromotionSection
