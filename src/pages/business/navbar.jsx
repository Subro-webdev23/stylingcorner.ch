import { HomeLogo } from 'assets/icons'
import { LanguageMenu } from 'components/app/language-menu'
import { ChevronDown, Menu, X } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, useNavigate } from 'react-router-dom'
function Navbar() {
	const navigate = useNavigate()
	const { i18n, t } = useTranslation()
	const [isMenuOpen, setIsMenuOpen] = useState(false)

	const toggleMenu = () => {
		setIsMenuOpen(!isMenuOpen)
	}

	const changeLanguage = lng => {
		i18n.changeLanguage(lng)
	}

	return (
		<section>
			<div className="h-[92px] flex items-center justify-between">
				<div className="">
					<img
						onClick={() => navigate('/')}
						src={HomeLogo}
						alt=""
						className="w-[180px] mx-4 cursor-pointer"
					/>
				</div>

				<div className="text-black hidden sm:flex gap-8 items-center">
					<div className="flex items-center gap-2 ">
						{/* <img src="/images/flagpack_gb-ukm (1).svg" alt="" />
            <span>ENG</span>
            <ChevronDown size={12} /> */}
						<LanguageMenu
							value={i18n.language || window.localStorage.i18nextLng}
							onChange={changeLanguage}
							options={['en', 'de', 'fr', 'it']}
							className="border-0 text-md"
						/>
					</div>
					{/* <div
						className="border-r-2 border-[#D2C7C7] w-[160px] h-[36px] flex items-center cursor-pointer"
						onClick={() => navigate('/auth')}>
						<h2 className="">FOR COMPANIES</h2>						
					</div> */}

					<Link
						className="border-r-2 border-[#D2C7C7] w-[105px] flex items-center"
						to='https://pro.stylingcorner.ch'>
						<h2 className="text-white bg-primary py-3 px-4 rounded-md uppercase">{t(('navigations.labels.login'))}</h2>
					</Link>

					{/* <div className='border-r-2 border-[#D2C7C7] w-[160px] h-[36px] flex items-center cursor-pointer'></div> */}

					<Link className="cursor-pointer bg-primary text-white py-3 px-4 rounded-md" to='https://pro.stylingcorner.ch/join'>
						<h2 className="text-white uppercase">{t(('navigations.labels.register'))}</h2>
					</Link>
				</div>
				<div className="sm:hidden">
					<button
						onClick={toggleMenu}
						className="p-2 text-black hover:bg-gray-100 rounded-md transition-all duration-200">
						<div
							className={`transform transition-transform duration-300 ${isMenuOpen ? 'rotate-180' : 'rotate-0'}`}>
							{isMenuOpen ? <X size={24} /> : <Menu size={24} />}
						</div>
					</button>
				</div>
			</div>

			{/* Mobile Menu - Only visible on small screens when open */}
			<div
				className={`sm:hidden overflow-hidden transition-all duration-300 ease-in-out ${isMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
					}`}>
				<div className="bg-white border-t border-gray-200 shadow-lg">
					<div
						className={`px-4 py-4 space-y-4 transform transition-transform duration-300 ease-in-out ${isMenuOpen ? 'translate-y-0' : '-translate-y-4'
							}`}>
						{/* Language Selector */}
						<div className="flex items-center gap-2 py-3 border-b border-gray-100 hover:bg-gray-50 rounded-md px-2 transition-colors duration-200">
							<img src="/images/flagpack_gb-ukm (1).svg" alt="" />
							<span>ENG</span>
							<ChevronDown size={12} />
						</div>

						{/* Navigation Links */}
						<div
							onClick={
								() => window.open('https://pro.stylingcorner.ch')
							}
							className="py-3 border-b border-gray-100 hover:bg-gray-50 rounded-md px-2 transition-colors duration-200">
							<h2 className="text-black font-medium">{t(('navigations.labels.login'))}</h2>
						</div>


						<div
							onClick={
								() => window.open('https://pro.stylingcorner.ch/join')
							}
							className="py-3 hover:bg-gray-50 rounded-md px-2 transition-colors duration-200">
							<h2 className="text-black font-medium">{t(('navigations.labels.register'))}</h2>
						</div>
					</div>
				</div>
			</div>
		</section>
	)
}

export default Navbar
