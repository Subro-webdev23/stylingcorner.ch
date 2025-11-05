import { Dialog, Disclosure, Menu, Transition } from '@headlessui/react'
import { useTranslation } from 'react-i18next'
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom'

import { ArrowRightIcon, Bars3Icon, ChevronRightIcon, XMarkIcon } from '@heroicons/react/24/outline'

import { AppointoGreenIcon, BlackChevronDownIcon, HomeLogo } from 'assets/icons'
import clsx from 'clsx'
import { AuthOptions } from 'constants/constants'
import { collection, onSnapshot, query, where } from 'firebase/firestore'
import { useAppSelector } from 'hooks'
import useIsMobile from 'hooks/useIsMobile'
import { Fragment, useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import authService from 'services/auth-service'
import { getTKey } from 'utils/language'
import { db } from '../../firebase/config'
import { LanguageMenu } from './language-menu'
import { Support } from './support'

type NavItem = {
	name: string
	icon?: JSX.Element
	href: string
	current?: boolean
}

interface HeaderProps {
	navigationItems?: NavItem[]
	onLogoClick?: () => void
}

export const AppHeader = ({ navigationItems, onLogoClick }: HeaderProps) => {
	const { t, i18n } = useTranslation()
	const navigate = useNavigate()

	const changeLanguage = (lng: string) => {
		i18n.changeLanguage(lng)
	}

	return (
		<Disclosure as="nav" className="max-lg:py-3.5 bg-primary-gradient text-white lg:px-[60px] px-5">
			<div className="mx-auto w-full">
				<div className="w-full py-5 flex items-center h-fit justify-between">
					<div
						onClick={() => (onLogoClick ? onLogoClick() : navigate('/'))}
						className="flex cursor-pointer flex-shrink-0 max-lg:hidden items-center">
						<img className="w-48" src={AppointoGreenIcon} alt="Your Company" />
					</div>

					<div className="flex ml-auto justify-end lg:hidden shrink-0">
						<LanguageMenu
							value={i18n.language || window.localStorage.i18nextLng}
							onChange={changeLanguage}
							options={['en', 'de']}
						/>
					</div>

					<div className="hidden lg:flex items-center gap-x-3">
						<div className="flex-shrink-0 pr-5">
							<LanguageMenu
								value={i18n.language || window.localStorage.i18nextLng}
								onChange={changeLanguage}
								options={['en', 'de']}
							/>
						</div>
					</div>
				</div>
			</div>
		</Disclosure>
	)
}

export const DashboardHeader = ({ navigationItems, onLogoClick }: HeaderProps) => {
	const { t, i18n } = useTranslation()
	const auth = useAppSelector(state => state.auth)
	const [searchParams] = useSearchParams()
	const location = useLocation()
	const navigate = useNavigate()
	const isMobile = useIsMobile()

	const tKey = getTKey('header')

	const user = useAppSelector(state => state.auth)
	const profilePicture = useAppSelector(state => state.user.profile_url)

	const [isSupportVisible, setIsSupportVisible] = useState(false)
	const [unreadChatsCount, setUnreadChatsCount] = useState(0)

	useEffect(() => {
		if (user.id) {
			const q = query(collection(db, 'chats'), where(`unreadMessages.${user.id}`, '==', true))
			const unsubscribe = onSnapshot(q, querySnapshot => {
				setUnreadChatsCount(querySnapshot.size)
			})
			return () => unsubscribe()
		}
	}, [user.id])

	const defaultNavigation = user.accessToken
		? [
				{
					name: t('navigations.labels.dashboard'),
					icon: (
						<svg
							xmlns="http://www.w3.org/2000/svg"
							width="25"
							height="24"
							viewBox="0 0 25 24"
							fill="none">
							<rect
								x="4.09961"
								y="15.5996"
								width="7.2"
								height="4.8"
								rx="1"
								stroke={location.pathname === '/user' ? '#2EEBE2' : 'black'}
								className="fill-black group-hover:fill-white transition-all duration-200"
							/>
							<rect
								x="13.7"
								y="12"
								width="6"
								height="8.4"
								rx="1"
								stroke={location.pathname === '/user' ? '#2EEBE2' : 'black'}
								className="fill-black group-hover:fill-white transition-all duration-200"
							/>
							<rect
								x="13.7002"
								y="4.80078"
								width="6"
								height="4.8"
								rx="1"
								stroke={location.pathname === '/user' ? '#2EEBE2' : 'black'}
								className="fill-black group-hover:fill-white transition-all duration-200"
							/>
							<rect
								x="4.09961"
								y="4.80078"
								width="7.2"
								height="8.4"
								rx="1"
								stroke={location.pathname === '/user' ? '#2EEBE2' : 'black'}
								className="fill-black group-hover:fill-white transition-all duration-200"
							/>
						</svg>
					),
					current: location.pathname === '/user',
					href: '/user'
				},
				{
					name: t('navigations.labels.myAppointments'),
					icon: (
						<svg
							xmlns="http://www.w3.org/2000/svg"
							width="27"
							height="24"
							viewBox="0 0 27 24"
							fill="none">
							<path
								d="M15.3846 18.0003C14.8 18.0003 14.3013 17.7939 13.8885 17.3811C13.4756 16.9682 13.2692 16.4695 13.2692 15.8849C13.2692 15.3003 13.4756 14.8016 13.8885 14.3888C14.3013 13.9759 14.8 13.7695 15.3846 13.7695C15.9692 13.7695 16.4679 13.9759 16.8808 14.3888C17.2936 14.8016 17.5 15.3003 17.5 15.8849C17.5 16.4695 17.2936 16.9682 16.8808 17.3811C16.4679 17.7939 15.9692 18.0003 15.3846 18.0003ZM6.11538 21.0003C5.65513 21.0003 5.27083 20.8461 4.9625 20.5378C4.65417 20.2295 4.5 19.8452 4.5 19.3849V6.61568C4.5 6.15543 4.65417 5.77114 4.9625 5.46281C5.27083 5.15447 5.65513 5.00031 6.11538 5.00031H7.8846V3.30801C7.8846 3.15287 7.93557 3.02434 8.0375 2.92241C8.13942 2.82049 8.26794 2.76953 8.42308 2.76953C8.57821 2.76953 8.70673 2.82049 8.80865 2.92241C8.91057 3.02434 8.96152 3.15287 8.96152 3.30801V5.00031H16.1154V3.26953C16.1154 3.12723 16.1631 3.00832 16.2587 2.91281C16.3542 2.81729 16.4731 2.76953 16.6154 2.76953C16.7577 2.76953 16.8766 2.81729 16.9721 2.91281C17.0676 3.00832 17.1154 3.12723 17.1154 3.26953V5.00031H18.8846C19.3449 5.00031 19.7292 5.15447 20.0375 5.46281C20.3458 5.77114 20.5 6.15543 20.5 6.61568V19.3849C20.5 19.8452 20.3458 20.2295 20.0375 20.5378C19.7292 20.8461 19.3449 21.0003 18.8846 21.0003H6.11538ZM6.11538 20.0003H18.8846C19.0385 20.0003 19.1795 19.9362 19.3077 19.808C19.4359 19.6798 19.5 19.5388 19.5 19.3849V10.6157H5.5V19.3849C5.5 19.5388 5.5641 19.6798 5.6923 19.808C5.82052 19.9362 5.96154 20.0003 6.11538 20.0003ZM5.5 9.61568H19.5V6.61568C19.5 6.46185 19.4359 6.32082 19.3077 6.19261C19.1795 6.06441 19.0385 6.00031 18.8846 6.00031H6.11538C5.96154 6.00031 5.82052 6.06441 5.6923 6.19261C5.5641 6.32082 5.5 6.46185 5.5 6.61568V9.61568Z"
								fill={location.pathname === '/user/appointments' ? '#2EEBE2' : 'black'}
								className="fill-black group-hover:fill-white transition-all duration-200"
							/>
							<circle cx="21.5" cy="5" r="5" fill="#F84C6B" />
						</svg>
					),
					current: location.pathname === '/user/appointments',
					href: '/user/appointments'
				},
				{
					name: t('navigations.labels.relatedPersons'),
					icon: (
						<svg
							xmlns="http://www.w3.org/2000/svg"
							width="24"
							height="24"
							viewBox="0 0 24 24"
							fill={location.pathname === '/related-persons' ? '#2EEBE2' : 'black'}>
							<path
								d="M17.625 14.7863C17.3658 14.2638 16.9856 13.8109 16.5159 13.4652C16.0463 13.1195 15.5008 12.891 14.925 12.7988C15.3793 12.4148 15.7527 11.9441 16.0231 11.4142C16.2935 10.8842 16.4556 10.3058 16.5 9.7125C16.8541 9.64029 17.1798 9.46727 17.4379 9.21426C17.696 8.96125 17.8755 8.63903 17.9547 8.2864C18.034 7.93376 18.0096 7.56574 17.8846 7.22663C17.7595 6.88752 17.5392 6.59178 17.25 6.375C17.3775 5.88 17.91 3.50625 16.755 2.35125C15.8925 1.5 14.58 1.68375 14.0175 1.81875C13.7475 1.53375 13.1625 1.125 12 1.125C10.3687 1.125 7.64245 1.125 6.7912 2.83125C6.11995 4.17 6.4162 5.9625 6.5287 6.58125C6.29645 6.82412 6.13373 7.12494 6.05758 7.45225C5.98143 7.77956 5.99464 8.12131 6.09584 8.44176C6.19703 8.76221 6.38249 9.04957 6.6328 9.27379C6.88312 9.498 7.18909 9.65082 7.5187 9.71625C7.56209 10.309 7.72303 10.8871 7.99215 11.417C8.26127 11.9468 8.63318 12.4178 9.0862 12.8025C8.51037 12.8947 7.9649 13.1232 7.49525 13.4689C7.0256 13.8146 6.64536 14.2676 6.3862 14.79C6.1687 14.8875 3.13495 14.9213 2.66245 17.7488L1.87495 22.44C1.86619 22.494 1.86936 22.5493 1.88424 22.602C1.89912 22.6547 1.92535 22.7034 1.96109 22.7449C1.99682 22.7863 2.0412 22.8195 2.09111 22.8419C2.14101 22.8644 2.19523 22.8757 2.24995 22.875H21.75C21.8047 22.8757 21.8589 22.8644 21.9088 22.8419C21.9587 22.8195 22.0031 22.7863 22.0388 22.7449C22.0746 22.7034 22.1008 22.6547 22.1157 22.602C22.1305 22.5493 22.1337 22.494 22.125 22.44L21.3375 17.745C20.8575 14.8763 17.91 14.9175 17.625 14.7863ZM16.6162 14.5913L13.875 14.0625V13.5H14.3362C14.772 13.4999 15.2023 13.5979 15.5951 13.7868C15.9878 13.9758 16.333 14.2507 16.605 14.5913H16.6162ZM10.875 14.37V13.7288C11.612 13.9257 12.3879 13.9257 13.125 13.7288V14.37C13.1233 14.4583 13.1529 14.5443 13.2085 14.6129C13.2641 14.6814 13.342 14.7282 13.4287 14.745L14.025 14.8613L11.9325 16.3388L9.94495 14.8688L10.5712 14.745C10.6579 14.7282 10.7359 14.6814 10.7914 14.6129C10.847 14.5443 10.8766 14.4583 10.875 14.37ZM11.7037 17.0963C11.7676 17.1423 11.8443 17.1671 11.9231 17.1671C12.0018 17.1671 12.0786 17.1423 12.1425 17.0963L14.49 15.4388L13.3987 22.125H10.6012L9.5137 15.4725L11.7037 17.0963ZM16.5 8.9325V7.245V6.87L16.5937 6.84C16.8003 6.93192 16.9744 7.08395 17.0933 7.27629C17.2122 7.46862 17.2704 7.69232 17.2603 7.91821C17.2502 8.14411 17.1722 8.36171 17.0366 8.54264C16.9009 8.72357 16.7139 8.85943 16.5 8.9325ZM7.4587 3.16875C8.10745 1.875 10.6387 1.875 12 1.875C13.215 1.875 13.53 2.40375 13.5412 2.41875C13.5818 2.50017 13.6505 2.56408 13.7347 2.59858C13.8188 2.63307 13.9127 2.6358 13.9987 2.60625C13.9987 2.60625 15.4612 2.115 16.2487 2.89125C17.0362 3.6675 16.7662 5.28375 16.5787 6.07875L16.0237 6.24375C15.6937 6.345 15.7687 6.705 15.7575 6.7425C15.1425 6.525 14.0962 6.0375 13.8825 5.16C13.8646 5.08979 13.8268 5.02625 13.7736 4.97707C13.7204 4.92789 13.6541 4.89517 13.5827 4.88287C13.5113 4.87058 13.4378 4.87923 13.3713 4.90778C13.3047 4.93633 13.2478 4.98355 13.2075 5.04375C12.6946 5.70571 11.9731 6.17486 11.16 6.375C10.2042 6.59307 9.22974 6.71865 8.24995 6.75C8.2312 6.6525 8.36245 6 7.87495 6C7.64818 6.00558 7.4239 6.04866 7.2112 6.1275C7.0987 5.43375 6.98245 4.125 7.4587 3.16875ZM6.74995 7.875C6.74922 7.71584 6.78226 7.55833 6.8469 7.41288C6.91155 7.26743 7.00632 7.13736 7.12495 7.03125L7.49995 6.90375V8.9325C7.28112 8.85513 7.09158 8.71197 6.95731 8.52265C6.82303 8.33333 6.75061 8.1071 6.74995 7.875ZM8.24995 9.375V7.5C9.28984 7.47778 10.3249 7.35216 11.34 7.125C12.1162 6.92803 12.8249 6.5251 13.3912 5.95875C13.9762 6.915 15.195 7.37625 15.75 7.545V9.375C15.75 10.3696 15.3549 11.3234 14.6516 12.0267C13.9483 12.7299 12.9945 13.125 12 13.125C11.0054 13.125 10.0516 12.7299 9.3483 12.0267C8.64504 11.3234 8.24995 10.3696 8.24995 9.375ZM9.6637 13.5H10.125V14.0625L7.39495 14.5913C7.66692 14.2507 8.0121 13.9758 8.40486 13.7868C8.79761 13.5979 9.22787 13.4999 9.6637 13.5ZM3.4012 17.8688C3.75745 15.7313 5.99245 15.6525 6.0937 15.6188C6.02472 15.92 5.99323 16.2286 5.99995 16.5375C5.61646 16.6135 5.26458 16.8028 4.98982 17.0809C4.71505 17.359 4.53004 17.7131 4.4587 18.0975L4.0837 20.0475C4.05372 20.2112 4.06044 20.3796 4.10339 20.5404C4.14633 20.7012 4.22443 20.8505 4.33204 20.9775C4.43966 21.1045 4.57411 21.206 4.72571 21.2747C4.87731 21.3435 5.04227 21.3777 5.2087 21.375H5.62495V20.625H5.21245C5.15698 20.6259 5.10199 20.6145 5.05146 20.5916C5.00092 20.5687 4.95611 20.5348 4.92023 20.4925C4.88436 20.4502 4.85833 20.4004 4.84401 20.3468C4.8297 20.2932 4.82746 20.2371 4.83745 20.1825L5.1937 18.2325C5.2432 17.9562 5.38827 17.7062 5.60353 17.526C5.81879 17.3459 6.09053 17.2472 6.3712 17.2472C6.65188 17.2472 6.92362 17.3459 7.13888 17.526C7.35413 17.7062 7.4992 17.9562 7.5487 18.2325L7.90495 20.1825C7.91495 20.2371 7.91271 20.2932 7.89839 20.3468C7.88408 20.4004 7.85805 20.4502 7.82217 20.4925C7.7863 20.5348 7.74148 20.5687 7.69095 20.5916C7.64042 20.6145 7.58543 20.6259 7.52995 20.625H7.12495V21.375H7.53745C7.70389 21.3777 7.86885 21.3435 8.02045 21.2747C8.17204 21.206 8.3065 21.1045 8.41411 20.9775C8.52173 20.8505 8.59983 20.7012 8.64277 20.5404C8.68572 20.3796 8.69244 20.2112 8.66245 20.0475L8.3062 18.0975C8.23386 17.7111 8.04663 17.3555 7.76899 17.0772C7.49134 16.7989 7.13619 16.6108 6.74995 16.5375C6.7382 16.1664 6.79542 15.7964 6.9187 15.4463L8.6962 15.1013L9.8437 22.125H2.69245L3.4012 17.8688ZM14.1562 22.125L15.3037 15.1013L17.0812 15.4463C17.3437 16.1963 17.2162 16.6463 17.25 17.6963C16.8965 17.7875 16.5884 18.0046 16.3835 18.3068C16.1786 18.6089 16.0909 18.9754 16.1369 19.3376C16.1829 19.6998 16.3594 20.0328 16.6334 20.2741C16.9073 20.5155 17.2599 20.6486 17.625 20.6486C17.99 20.6486 18.3426 20.5155 18.6165 20.2741C18.8905 20.0328 19.067 19.6998 19.113 19.3376C19.159 18.9754 19.0713 18.6089 18.8664 18.3068C18.6615 18.0046 18.3535 17.7875 18 17.6963C18 16.6275 18.0525 16.275 17.9062 15.6263C18.015 15.675 20.2425 15.75 20.5987 17.8763L21.3075 22.125H14.1562ZM17.625 18.375C17.7733 18.375 17.9183 18.419 18.0416 18.5014C18.165 18.5838 18.2611 18.7009 18.3179 18.838C18.3746 18.975 18.3895 19.1258 18.3605 19.2713C18.3316 19.4168 18.2602 19.5504 18.1553 19.6553C18.0504 19.7602 17.9168 19.8317 17.7713 19.8606C17.6258 19.8895 17.475 19.8747 17.3379 19.8179C17.2009 19.7611 17.0838 19.665 17.0014 19.5417C16.9189 19.4183 16.875 19.2733 16.875 19.125C16.875 18.9261 16.954 18.7353 17.0946 18.5947C17.2353 18.454 17.426 18.375 17.625 18.375Z"
								fill={location.pathname === '/related-persons' ? '#2EEBE2' : 'black'}
								className="fill-black group-hover:fill-white transition-all duration-200"
							/>
						</svg>
					),
					current: location.pathname === '/related-persons',
					href: '/related-persons'
				},
				{
					name: t('navigations.labels.documents'),
					icon: (
						<svg
							xmlns="http://www.w3.org/2000/svg"
							width="24"
							height="22"
							viewBox="0 0 14 18"
							fill="none">
							<path
								d="M3.65005 14.3498H10.35V13.6498H3.65005V14.3498ZM3.65005 10.3498H10.35V9.64981H3.65005V10.3498ZM1.80005 17.6998C1.36672 17.6998 1.00838 17.5581 0.725049 17.2748C0.441716 16.9915 0.300049 16.6331 0.300049 16.1998V1.7998C0.300049 1.36647 0.441716 1.00814 0.725049 0.724805C1.00838 0.441471 1.36672 0.299805 1.80005 0.299805H9.65005L13.7 4.3498V16.1998C13.7 16.6331 13.5584 16.9915 13.275 17.2748C12.9917 17.5581 12.6334 17.6998 12.2 17.6998H1.80005ZM9.30005 4.6998V0.999805H1.80005C1.60005 0.999805 1.41672 1.08314 1.25005 1.2498C1.08338 1.41647 1.00005 1.5998 1.00005 1.7998V16.1998C1.00005 16.3998 1.08338 16.5831 1.25005 16.7498C1.41672 16.9165 1.60005 16.9998 1.80005 16.9998H12.2C12.4 16.9998 12.5834 16.9165 12.75 16.7498C12.9167 16.5831 13 16.3998 13 16.1998V4.6998H9.30005Z"
								fill={location.pathname === '/user/documents' ? '#2EEBE2' : 'black'}
								className="fill-black group-hover:fill-white transition-all duration-200"
							/>
						</svg>
					),
					current: location.pathname === '/user/documents',
					href: '/user/documents'
				},
				{
					name: t('navigations.labels.chats'),
					icon: (
						<div style={{ position: 'relative', display: 'inline-block' }}>
							<svg
								width="25"
								height="24"
								viewBox="0 0 25 24"
								fill="none"
								xmlns="http://www.w3.org/2000/svg">
								<rect x="0.962891" width="24" height="24" rx="4" fill="none" />
								<path
									d="M21.9629 11.5C21.9663 12.8199 21.658 14.1219 21.0629 15.3C20.3573 16.7118 19.2726 17.8992 17.9303 18.7293C16.588 19.5594 15.0411 19.9994 13.4629 20C12.143 20.0035 10.841 19.6951 9.66289 19.1L3.96289 21L5.86289 15.3C5.26782 14.1219 4.95945 12.8199 4.96289 11.5C4.9635 9.92179 5.4035 8.37488 6.23361 7.03258C7.06372 5.69028 8.25115 4.6056 9.66289 3.90003C10.841 3.30496 12.143 2.99659 13.4629 3.00003H13.9629C16.0472 3.11502 18.0159 3.99479 19.492 5.47089C20.9681 6.94699 21.8479 8.91568 21.9629 11V11.5Z"
									stroke={location.pathname === '/chats' ? '#2EEBE2' : 'black'}
									strokeLinecap="round"
									strokeLinejoin="round"
									className="fill-black group-hover:fill-white transition-all duration-200"
								/>
							</svg>
							{unreadChatsCount > 0 && (
								<div
									style={{
										position: 'absolute',
										top: '-5px',
										right: '-5px',
										backgroundColor: '#F84C6B',
										borderRadius: '50%',
										width: '16px',
										height: '16px',
										display: 'flex',
										alignItems: 'center',
										justifyContent: 'center',
										color: 'white',
										fontSize: '10px',
										fontWeight: 'bold'
									}}>
									{unreadChatsCount}
								</div>
							)}
						</div>
					),
					current: location.pathname === '/chats',
					href: '/chats'
				},
				{
					name: t('navigations.labels.coupons'),
					icon: (
						<svg
							width="24"
							height="24"
							viewBox="0 0 20 20"
							fill="none"
							xmlns="http://www.w3.org/2000/svg">
							<path
								opacity="0.7"
								d="M19.3815 13.7517L13.7517 19.3815C13.6003 19.532 13.4299 19.645 13.2406 19.7204C13.0513 19.7957 12.8626 19.8333 12.6744 19.8333C12.486 19.8333 12.2977 19.7957 12.1094 19.7204C11.921 19.645 11.7516 19.532 11.601 19.3815L4.43917 12.2275C4.29708 12.0908 4.18833 11.9304 4.11292 11.7463C4.03764 11.5621 4 11.3683 4 11.165V5.51438C4 5.09799 4.14715 4.74146 4.44146 4.44479C4.7359 4.14826 5.09354 4 5.51437 4H11.165C11.3663 4 11.5612 4.04083 11.7498 4.1225C11.9385 4.20403 12.1021 4.31382 12.2404 4.45188L19.3815 11.6058C19.5341 11.7572 19.6454 11.9275 19.7154 12.1167C19.7854 12.306 19.8204 12.4958 19.8204 12.686C19.8204 12.8763 19.7854 13.0634 19.7154 13.2473C19.6454 13.4313 19.5341 13.5994 19.3815 13.7517ZM12.8606 18.5031L18.4904 12.8733C18.5437 12.82 18.5704 12.7572 18.5704 12.685C18.5704 12.6129 18.5437 12.5502 18.4904 12.4969L11.2565 5.25792H5.51437C5.43965 5.25792 5.37687 5.28201 5.32604 5.33021C5.27535 5.37826 5.25 5.43965 5.25 5.51438V11.1523C5.25 11.1844 5.25535 11.2164 5.26604 11.2483C5.27674 11.2804 5.29542 11.3098 5.32208 11.3365L12.484 18.5031C12.5374 18.5566 12.6002 18.5833 12.6723 18.5833C12.7444 18.5833 12.8072 18.5566 12.8606 18.5031ZM7.35417 8.39896C7.64472 8.39896 7.89153 8.29771 8.09458 8.09521C8.2975 7.89271 8.39896 7.64674 8.39896 7.35729C8.39896 7.06576 8.29771 6.81799 8.09521 6.61396C7.89271 6.40979 7.64674 6.30771 7.35729 6.30771C7.06576 6.30771 6.81799 6.40944 6.61396 6.61292C6.40979 6.81639 6.30771 7.06347 6.30771 7.35417C6.30771 7.64472 6.40944 7.89153 6.61292 8.09458C6.81639 8.2975 7.06347 8.39896 7.35417 8.39896Z"
								fill={location.pathname === '/user/incentives' ? '#2EEBE2' : 'black'}
								className="fill-black group-hover:fill-white transition-all duration-200"
							/>
						</svg>
					),
					current: location.pathname === '/user/incentives',
					href: '/user/incentives'
				}
			]
		: [
				{ name: t('navigations.labels.home'), href: '/', current: true },
				{
					name: t('navigations.labels.login'),
					href: `/auth?tab=${AuthOptions.LOGIN}`,
					current: searchParams.get('tab') === AuthOptions.LOGIN
				},
				{
					name: t('navigations.labels.register'),
					href: `/auth?tab=${AuthOptions.REGISTER}`,
					current: searchParams.get('tab') === AuthOptions.REGISTER
				}
			]

	const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
	const [navigation, setNavigation] = useState<
		Array<{ name: string; icon?: JSX.Element; href: string; current?: boolean }>
	>(navigationItems ?? defaultNavigation)

	useEffect(() => {
		setNavigation(defaultNavigation)
	}, [unreadChatsCount])

	const changeLanguage = (lng: string) => {
		i18n.changeLanguage(lng)
	}
	const [scrolled, setScrolled] = useState(false)

	useEffect(() => {
		const onScroll = () => setScrolled(window.scrollY > 0)
		window.addEventListener('scroll', onScroll)
		return () => window.removeEventListener('scroll', onScroll)
	}, [])

	return (
		<Disclosure
			as="nav"
			className={`max-lg:py-3.5 text-black lg:px-[60px] px-5 ${scrolled ? 'fixed top-0 left-0 z-50 w-full bg-white' : ''}`}>
			{({ open }) => (
				<>
					{isSupportVisible && <Support onClose={() => setIsSupportVisible(false)} />}
					<div className="w-full">
						<div className="flex justify-between items-center lg:hidden">
							{/* <Disclosure.Button
								onClick={() => setMobileMenuOpen(true)}
								className="relative inline-flex items-center justify-center rounded-md p-2 text-black hover:bg-primary hover:text-white focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white">
								<span className="absolute -inset-0.5" />
								<span className="sr-only">Open main menu</span>
								<Bars3Icon className="block h-6 w-6 text-black" aria-hidden="true" />
							</Disclosure.Button> */}
							<div className="w-full flex items-center h-10 justify-between">
								<div
									onClick={() => navigate('/')}
									className="flex-grow shrink-0 flex cursor-pointer">
									<img className="w-48" src={HomeLogo} alt="Your Company" />
								</div>

								<button
									onClick={() => setMobileMenuOpen(true)}
									className="text-black focus:outline-none">
									<Bars3Icon className="h-6 w-6" />
								</button>
							</div>

							{/* <div className="lg:hidden flex items-center gap-x-3">
								<LanguageMenu
									value={i18n.language || window.localStorage.i18nextLng}
									onChange={changeLanguage}
									options={['en', 'de']}
								/>

								<Menu as="div" className="relative z-50">
									<div>
										<Menu.Button className="relative flex rounded-full bg-white text-sm focus:outline-none focus:ring-0">
											<img
												className="h-8 w-8 rounded-full object-cover"
												src={profilePicture === 'crm' ? ProfilePhotoIcon : profilePicture}
											/>
										</Menu.Button>
									</div>
									<Transition
										as={Fragment}
										enter="transition ease-out duration-200"
										enterFrom="transform opacity-0 scale-95"
										enterTo="transform opacity-100 scale-100"
										leave="transition ease-in duration-75"
										leaveFrom="transform opacity-100 scale-100"
										leaveTo="transform opacity-0 scale-95">
										<Menu.Items className="absolute z-50 right-0 mt-2 w-48 origin-top-right rounded-md bg-white py-1 shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
											<Menu.Item>
												{({ active }) => (
													<a
														href="/user/edit"
														className={clsx(
															!active
																? 'bg-white text-primary-light'
																: 'bg-primary-light text-black',
															'px-4 py-2 text-sm flex gap-x-2.5 whitespace-nowrap'
														)}>
														<svg
															xmlns="http://www.w3.org/2000/svg"
															width="20"
															height="20"
															viewBox="0 0 20 20"
															fill="none">
															<path
																d="M10.0001 10.3857C11.1853 10.3857 12.3425 9.66665 13.2588 8.36094C14.0674 7.20866 14.5501 5.78399 14.5501 4.54995C14.5502 2.04112 12.509 0 10.0001 0C7.49131 0 5.4502 2.04112 5.4502 4.54995C5.4502 5.78399 5.9329 7.20866 6.74151 8.36094C7.65775 9.66665 8.81503 10.3857 10.0001 10.3857ZM10.0001 0.741937C12.0999 0.741937 13.8082 2.45022 13.8082 4.54995C13.8082 5.62106 13.3649 6.91802 12.6515 7.93477C11.8893 9.02087 10.923 9.6438 10.0001 9.6438C9.07733 9.6438 8.11098 9.02087 7.34881 7.93477C6.63537 6.91802 6.19213 5.62106 6.19213 4.54995C6.19213 2.45022 7.90042 0.741937 10.0001 0.741937Z"
																fill={active ? 'white' : '#5964D3'}
															/>
															<path
																d="M16.6675 12.421C15.8658 11.1768 14.7372 10.1836 13.4036 9.54879C13.2619 9.48137 13.0933 9.51031 12.9822 9.62105C12.0883 10.5124 11.0571 10.9835 9.99994 10.9835C8.94263 10.9835 7.91154 10.5124 7.01825 9.6211C6.90715 9.51026 6.73839 9.48127 6.59678 9.54874C5.26317 10.1836 4.13444 11.1768 3.33265 12.4209C2.50905 13.6989 2.07373 15.1816 2.07373 16.7086V16.7151C2.07373 16.8197 2.11795 16.9195 2.19546 16.9899C4.336 18.9311 7.10767 20.0002 9.99989 20.0002C12.8921 20.0002 15.6637 18.9311 17.8043 16.9899C17.8818 16.9195 17.9261 16.8198 17.9261 16.7151V16.7086C17.9262 15.1816 17.4909 13.6989 16.6675 12.421ZM9.99994 19.2583C7.34772 19.2583 4.80366 18.2979 2.8174 16.5506C2.84624 15.2223 3.23852 13.9367 3.95632 12.8229C4.63727 11.7663 5.5781 10.9094 6.68798 10.3321C7.67946 11.2448 8.81952 11.7254 9.99994 11.7254C11.1802 11.7254 12.3204 11.2447 13.3124 10.332C14.4222 10.9093 15.363 11.7662 16.0438 12.8228C16.7615 13.9366 17.1536 15.2221 17.1825 16.5505C15.1962 18.2979 12.6522 19.2583 9.99994 19.2583Z"
																fill={active ? 'white' : '#5964D3'}
															/>
														</svg>
														{t(tKey('personalInfo'))}
													</a>
												)}
											</Menu.Item>
											<Menu.Item>
												{({ active }) => (
													<a
														href="/change-password"
														className={clsx(
															!active
																? 'bg-white text-primary-light'
																: 'bg-primary-light text-black',
															'flex items-center gap-x-2.5 px-4 py-2 text-sm'
														)}>
														<svg
															xmlns="http://www.w3.org/2000/svg"
															width="24"
															height="24"
															viewBox="0 0 24 24"
															fill="none">
															<path
																d="M10.2824 10.6752C9.3646 10.6752 8.57888 10.3484 7.92526 9.69479C7.27165 9.04117 6.94484 8.25544 6.94484 7.3376C6.94484 6.41976 7.27165 5.63403 7.92526 4.98042C8.57888 4.32681 9.3646 4 10.2824 4C11.2003 4 11.986 4.32681 12.6396 4.98042C13.2932 5.63403 13.62 6.41976 13.62 7.3376C13.62 8.25544 13.2932 9.04117 12.6396 9.69479C11.986 10.3484 11.2003 10.6752 10.2824 10.6752ZM3.00024 19.3283C2.44796 19.3283 2.00024 18.8805 2.00024 18.3283V17.7213C2.00024 17.1856 2.13416 16.7375 2.40199 16.3769C2.66983 16.0164 3.05097 15.7228 3.54543 15.4962C4.53435 15.0223 5.52327 14.636 6.51219 14.3373C7.50111 14.0386 8.75786 13.8892 10.2824 13.8892H10.2925C10.5269 13.8892 10.6869 14.1236 10.6378 14.3528C10.6257 14.4092 10.6129 14.464 10.5992 14.5173C10.5625 14.6603 10.4301 14.7545 10.2824 14.7545C8.92268 14.7545 7.74834 14.8833 6.75942 15.1408C5.7705 15.3983 4.84339 15.764 3.97808 16.2379C3.54543 16.4645 3.25185 16.6911 3.09733 16.9178C2.94281 17.1444 2.86555 17.4122 2.86555 17.7213C2.86555 18.1309 3.19761 18.4629 3.60724 18.4629H10.1988C10.4702 18.4629 10.7114 18.6366 10.7924 18.8956C10.8561 19.0997 10.7108 19.3283 10.497 19.3283H3.00024ZM18.3447 19.73C18.1715 19.73 18.0267 19.5984 18.0103 19.426L17.9723 19.0266C17.9389 18.676 17.6696 18.4012 17.3389 18.2801C17.1765 18.2205 17.0185 18.1476 16.8649 18.0612C16.7103 17.9742 16.5647 17.8759 16.4282 17.7662C16.1512 17.5437 15.7772 17.4474 15.4514 17.5894L15.0685 17.7563C14.912 17.8245 14.7293 17.7652 14.6428 17.6181C14.5538 17.4668 14.5957 17.2725 14.739 17.1713L15.0408 16.9583C15.3287 16.7551 15.4219 16.378 15.3498 16.033C15.3092 15.8385 15.2888 15.639 15.2888 15.4344C15.2888 15.2316 15.3088 15.0338 15.3487 14.8411C15.4217 14.4887 15.3382 14.1042 15.0556 13.8815L14.7501 13.6408C14.6161 13.5352 14.5807 13.347 14.6672 13.2C14.7567 13.0478 14.9476 12.9891 15.1071 13.0647L15.4523 13.2282C15.7725 13.3798 16.1483 13.2789 16.4275 13.061C16.5568 12.96 16.6975 12.8704 16.8495 12.7921C17.0087 12.7101 17.1713 12.6405 17.3374 12.5833C17.6704 12.4687 17.9389 12.1927 17.9723 11.8421L18.0103 11.4428C18.0267 11.2704 18.1715 11.1388 18.3447 11.1388C18.5208 11.1388 18.6671 11.2749 18.6796 11.4507L18.7076 11.8419C18.7325 12.1908 18.9967 12.4692 19.3275 12.583C19.4938 12.6402 19.6567 12.7099 19.8162 12.7921C19.9682 12.8704 20.1089 12.96 20.2382 13.061C20.5175 13.2789 20.8933 13.3798 21.2134 13.2282L21.5586 13.0647C21.7182 12.9891 21.909 13.0478 21.9986 13.2C22.085 13.347 22.0496 13.5352 21.9157 13.6408L21.6084 13.8828C21.3264 14.105 21.2419 14.488 21.3154 14.8394C21.3564 15.0355 21.3769 15.2354 21.3769 15.4393C21.3769 15.6419 21.3566 15.8398 21.3162 16.0331C21.2439 16.378 21.337 16.7551 21.6249 16.9583L21.9267 17.1713C22.0701 17.2725 22.1119 17.4668 22.0229 17.6181C21.9364 17.7652 21.7537 17.8245 21.5973 17.7563L21.2143 17.5894C20.8885 17.4474 20.5146 17.5437 20.2375 17.7662C20.101 17.8759 19.9554 17.9742 19.8008 18.0612C19.647 18.1477 19.4887 18.2208 19.3259 18.2804C18.9974 18.4007 18.7325 18.6779 18.7076 19.0269L18.6796 19.4181C18.6671 19.5938 18.5208 19.73 18.3447 19.73ZM18.3202 17.5976C18.9158 17.5976 19.4248 17.3856 19.8471 16.9614C20.2695 16.5372 20.4807 16.0273 20.4807 15.4316C20.4807 14.836 20.2686 14.327 19.8444 13.9046C19.4202 13.4823 18.9103 13.2711 18.3147 13.2711C17.719 13.2711 17.21 13.4832 16.7877 13.9074C16.3653 14.3316 16.1542 14.8415 16.1542 15.4371C16.1542 16.0328 16.3662 16.5418 16.7904 16.9641C17.2146 17.3865 17.7245 17.5976 18.3202 17.5976ZM10.2824 9.8099C10.9623 9.8099 11.5443 9.56782 12.0285 9.08366C12.5127 8.59951 12.7547 8.01749 12.7547 7.3376C12.7547 6.65772 12.5127 6.0757 12.0285 5.59154C11.5443 5.10738 10.9623 4.8653 10.2824 4.8653C9.60256 4.8653 9.02054 5.10738 8.53638 5.59154C8.05223 6.0757 7.81015 6.65772 7.81015 7.3376C7.81015 8.01749 8.05223 8.59951 8.53638 9.08366C9.02054 9.56782 9.60256 9.8099 10.2824 9.8099Z"
																fill={active ? 'white' : '#5964D3'}
															/>
														</svg>
														{t(tKey('settings'))}
													</a>
												)}
											</Menu.Item>
											<Menu.Item>
												{({ active }) => (
													<a
														href={isMobile ? '/support' : '/?support=true'}
														className={clsx(
															!active
																? 'bg-white text-primary-light'
																: 'bg-primary-light text-white',
															'flex items-center gap-x-2.5 px-4 py-2 text-sm'
														)}>
														<svg
															xmlns="http://www.w3.org/2000/svg"
															width="20"
															height="20"
															viewBox="0 0 20 20"
															fill="none">
															<path
																d="M10.025 2.42224C9.97832 2.42208 9.93219 2.43238 9.89001 2.45239C9.84783 2.4724 9.81067 2.50161 9.78126 2.53786C9.66876 2.67849 8.40626 4.25036 7.05313 6.24411C7.2575 5.84341 7.36456 5.40018 7.36563 4.95036C7.36251 3.43786 4.97188 0.453489 4.68751 0.115989C4.6582 0.0800495 4.62126 0.0510831 4.57938 0.0311902C4.53749 0.0112973 4.49169 0.000976563 4.44532 0.000976562C4.39895 0.000976563 4.35316 0.0112973 4.31127 0.0311902C4.26938 0.0510831 4.23244 0.0800495 4.20313 0.115989C3.94063 0.453489 1.56251 3.43786 1.56251 4.95036C1.56109 5.54284 1.74118 6.12155 2.07855 6.6086C2.41592 7.09565 2.89438 7.46768 3.44954 7.67463C4.0047 7.88158 4.60994 7.91353 5.1838 7.76616C5.75766 7.6188 6.27262 7.2992 6.65938 6.85036C5.14688 9.15661 3.65313 11.8504 3.65313 13.591C3.65313 15.2834 4.32544 16.9065 5.52216 18.1032C6.71887 19.2999 8.34197 19.9722 10.0344 19.9722C11.7268 19.9722 13.3499 19.2999 14.5466 18.1032C15.7433 16.9065 16.4156 15.2834 16.4156 13.591C16.4156 10.1535 10.5281 2.84724 10.2781 2.53786C10.2477 2.50035 10.2091 2.47038 10.1652 2.45032C10.1212 2.43026 10.0733 2.42065 10.025 2.42224ZM4.45626 7.23161C3.85366 7.22749 3.27709 6.98543 2.85215 6.55815C2.42721 6.13086 2.18832 5.55298 2.18751 4.95036C2.18751 3.97536 3.65001 1.87536 4.45626 0.819114C5.26563 1.86599 6.73751 3.97536 6.73751 4.95036C6.73668 5.55513 6.49607 6.1349 6.06843 6.56254C5.64079 6.99018 5.06103 7.23079 4.45626 7.23161ZM10.025 19.3472C8.49886 19.3456 7.0357 18.7386 5.95655 17.6594C4.8774 16.5803 4.27041 15.1171 4.26876 13.591C4.26876 10.7629 8.90313 4.67224 10.025 3.23786C11.15 4.68786 15.7813 10.7597 15.7813 13.591C15.7796 15.1171 15.1726 16.5803 14.0935 17.6594C13.0143 18.7386 11.5512 19.3456 10.025 19.3472Z"
																fill={active ? 'white' : '#5964D3'}
															/>
															<path
																d="M8.61885 10.625V12.3312H6.9126C6.82972 12.3312 6.75023 12.3642 6.69163 12.4228C6.63302 12.4814 6.6001 12.5609 6.6001 12.6437V14.8312C6.6001 14.9141 6.63302 14.9936 6.69163 15.0522C6.75023 15.1108 6.82972 15.1437 6.9126 15.1437H8.61885V16.8531C8.61885 16.936 8.65177 17.0155 8.71038 17.0741C8.76898 17.1327 8.84847 17.1656 8.93135 17.1656H11.1188C11.2017 17.1656 11.2812 17.1327 11.3398 17.0741C11.3984 17.0155 11.4313 16.936 11.4313 16.8531V15.1406H13.1407C13.2236 15.1406 13.3031 15.1077 13.3617 15.0491C13.4203 14.9905 13.4532 14.911 13.4532 14.8281V12.6406C13.4532 12.5577 13.4203 12.4783 13.3617 12.4197C13.3031 12.361 13.2236 12.3281 13.1407 12.3281H11.4313V10.625C11.4313 10.5421 11.3984 10.4626 11.3398 10.404C11.2812 10.3454 11.2017 10.3125 11.1188 10.3125H8.93135C8.84847 10.3125 8.76898 10.3454 8.71038 10.404C8.65177 10.4626 8.61885 10.5421 8.61885 10.625ZM9.24385 12.6437V10.9375H10.8063V12.6437C10.8063 12.7266 10.8393 12.8061 10.8979 12.8647C10.9565 12.9233 11.036 12.9562 11.1188 12.9562H12.8282V14.5187H11.1188C11.036 14.5187 10.9565 14.5517 10.8979 14.6103C10.8393 14.6689 10.8063 14.7484 10.8063 14.8312V16.5406H9.24385V14.8281C9.24385 14.7452 9.21092 14.6658 9.15232 14.6072C9.09371 14.5485 9.01423 14.5156 8.93135 14.5156H7.2251V12.9531H8.93135C9.01423 12.9531 9.09371 12.9202 9.15232 12.8616C9.21092 12.803 9.24385 12.7235 9.24385 12.6406V12.6437Z"
																fill={active ? 'white' : '#5964D3'}
															/>
															<path
																d="M16.7625 2.37478C16.7331 2.33884 16.6962 2.30987 16.6543 2.28998C16.6124 2.27009 16.5666 2.25977 16.5203 2.25977C16.4739 2.25977 16.4281 2.27009 16.3862 2.28998C16.3443 2.30987 16.3074 2.33884 16.2781 2.37478C16.1031 2.58728 14.5906 4.48728 14.5906 5.46228C14.5906 5.97365 14.7937 6.46407 15.1553 6.82567C15.5169 7.18726 16.0073 7.3904 16.5187 7.3904C17.0301 7.3904 17.5205 7.18726 17.8821 6.82567C18.2437 6.46407 18.4468 5.97365 18.4468 5.46228C18.4375 4.48728 16.9343 2.58728 16.7625 2.37478ZM16.5187 6.7654C16.1731 6.7654 15.8416 6.62811 15.5973 6.38373C15.3529 6.13934 15.2156 5.80789 15.2156 5.46228C15.2156 4.9654 15.9375 3.84665 16.5187 3.0779C17.1 3.84665 17.8218 4.9529 17.8218 5.46228C17.8218 5.80789 17.6845 6.13934 17.4402 6.38373C17.1958 6.62811 16.8643 6.7654 16.5187 6.7654Z"
																fill={active ? 'white' : '#5964D3'}
															/>
														</svg>
														{t(tKey('helpAndSupport'))}
													</a>
												)}
											</Menu.Item>
											<Menu.Item>
												{({ active }) => (
													<span
														onClick={() => authService.logout()}
														className={clsx(
															!active
																? 'bg-white text-primary-light'
																: 'bg-primary-light text-white',
															'flex items-center gap-x-2.5 px-4 py-2 text-sm cursor-pointer'
														)}>
														<svg
															xmlns="http://www.w3.org/2000/svg"
															width="18"
															height="18"
															viewBox="0 0 18 18"
															fill="none">
															<g clipPath="url(#clip0_1345_17121)">
																<path
																	d="M10.125 15.75H7.125C6.918 15.75 6.75 15.582 6.75 15.375C6.75 15.168 6.918 15 7.125 15H10.125C10.7453 15 11.25 14.4953 11.25 13.875V10.125C11.25 9.918 11.418 9.75 11.625 9.75C11.832 9.75 12 9.918 12 10.125V13.875C12 14.9085 11.1593 15.75 10.125 15.75Z"
																	fill={active ? 'white' : '#5964D3'}
																/>
																<path
																	d="M17.625 8.25H10.125C9.918 8.25 9.75 8.082 9.75 7.875C9.75 7.668 9.918 7.5 10.125 7.5H17.625C17.832 7.5 18 7.668 18 7.875C18 8.082 17.832 8.25 17.625 8.25Z"
																	fill={active ? 'white' : '#5964D3'}
																/>
																<path
																	d="M14.6249 11.2497C14.5289 11.2497 14.4329 11.2129 14.3594 11.1402C14.2132 10.9939 14.2132 10.7562 14.3594 10.6099L17.0939 7.87541L14.3594 5.14091C14.2132 4.99466 14.2132 4.75691 14.3594 4.61066C14.5057 4.46441 14.7434 4.46441 14.8897 4.61066L17.8897 7.61066C18.0359 7.75691 18.0359 7.99466 17.8897 8.14091L14.8897 11.1409C14.8169 11.2129 14.7209 11.2497 14.6249 11.2497Z"
																	fill={active ? 'white' : '#5964D3'}
																/>
																<path
																	d="M6 18C5.835 18 5.67375 17.9722 5.5215 17.9183L1.029 16.4205C0.414 16.2157 0 15.6442 0 15V1.5C0 0.67275 0.67275 0 1.5 0C1.6665 0 1.8285 0.02775 1.97925 0.0825L6.471 1.5795C7.086 1.7835 7.5 2.355 7.5 3V16.5C7.5 17.3272 6.82725 18 6 18ZM1.5 0.75C1.086 0.75 0.75 1.08675 0.75 1.5V15C0.75 15.321 0.957 15.606 1.266 15.7095L5.766 17.2095C6.258 17.3842 6.75 16.9905 6.75 16.5V3C6.75 2.67825 6.543 2.39325 6.234 2.29125L1.734 0.79125C1.65675 0.7635 1.578 0.75 1.5 0.75Z"
																	fill={active ? 'white' : '#5964D3'}
																/>
																<path
																	d="M11.625 6C11.418 6 11.25 5.832 11.25 5.625V1.875C11.25 1.25475 10.7452 0.75 10.125 0.75H1.5C1.293 0.75 1.125 0.582 1.125 0.375C1.125 0.168 1.293 0 1.5 0H10.125C11.1593 0 12 0.8415 12 1.875V5.625C12 5.832 11.832 6 11.625 6Z"
																	fill={active ? 'white' : '#5964D3'}
																/>
															</g>
															<defs>
																<clipPath id="clip0_1345_17121">
																	<rect width="18" height="18" fill="white" />
																</clipPath>
															</defs>
														</svg>
														{t(tKey('signout'))}
													</span>
												)}
											</Menu.Item>
										</Menu.Items>
									</Transition>
								</Menu>
							</div> */}
						</div>
						<div className="max-lg:hidden w-full py-5 min-h-fit flex justify-between">
							<div className="flex flex-shrink-0 max-lg:hidden text-center items-center">
								<img
									onClick={() => (onLogoClick ? onLogoClick() : navigate('/'))}
									className="w-48 cursor-pointer"
									src={HomeLogo}
									alt="Styling Corner"
								/>
							</div>
							{/* <div className="flex items-center gap-x-[30px]">
								{navigation.map(item => (
									<NavLink key={item.name} to={item.href}>
										{({ isActive }) => (
											<div className="flex flex-col items-center">
												{item.icon}
												<p
													className={clsx(
														'text-center font-nunito texy-base leading-6',
														item.current ? 'text-tertiary font-semibold' : 'text-black font-normal'
													)}>
													{item.name}
												</p>
											</div>
										)}
									</NavLink>
								))}
							</div> */}
							{/* profile dropdown */}
							<div className="max-lg:hidden flex gap-x-5 items-center">
								<LanguageMenu
									value={i18n.language || window.localStorage.i18nextLng}
									onChange={changeLanguage}
									options={['en', 'de']}
								/>

								<Menu as="div" className="relative z-50">
									<div>
										<Menu.Button className="relative w-full grow flex rounded-full bg-transparent text-sm focus:outline-none">
											<div className="flex items-center gap-x-3">
												{/* <img
													className="h-10 w-10 rounded-full object-cover"
													src={profilePicture === 'crm' ? ProfilePhotoIcon : profilePicture}
												/> */}
												<p className="text-black text-left font-nunito font-semibold leading-4 text-sm">
													{user.fname + ' ' + user.lname}
												</p>

												<img className="h-6 w-6" src={BlackChevronDownIcon} />
											</div>
										</Menu.Button>
									</div>
									<Transition
										as={Fragment}
										enter="transition ease-out duration-200"
										enterFrom="transform opacity-0 scale-95"
										enterTo="transform opacity-100 scale-100"
										leave="transition ease-in duration-75"
										leaveFrom="transform opacity-100 scale-100"
										leaveTo="transform opacity-0 scale-95">
										<Menu.Items className="absolute gap-2 z-50 py-6 right-0 mt-2 w-64 origin-top-right rounded-md bg-white py-1 shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
											{navigation.map(item => (
												<NavLink key={item.name} to={item.href}>
													<Menu.Item>
														{({ active }) => (
															<div
																className={clsx(
																	!active ? 'bg-white text-black' : 'bg-[#5964D3] text-white',
																	'flex flex-row items-center gap-x-2.5 px-4 py-2 group'
																)}>
																{item.icon}
																<p
																	className={clsx(
																		!active ? 'bg-white text-black' : 'bg-[#5964D3] text-white',
																		'text-center font-nunito texy-base leading-6',
																		item.current
																			? 'text-tertiary font-semibold'
																			: 'text-black font-normal'
																	)}>
																	{item.name}
																</p>
															</div>
														)}
													</Menu.Item>
												</NavLink>
											))}
											<Menu.Item>
												{({ active }) => (
													<a
														href="/user/edit"
														className={clsx(
															!active ? 'bg-white text-black' : 'bg-[#5964D3] text-white',
															'px-4 py-2 font-nunito font-normal cursor-pointer flex gap-x-2.5 whitespace-nowrap'
														)}>
														<svg
															xmlns="http://www.w3.org/2000/svg"
															width="20"
															height="20"
															viewBox="0 0 20 20"
															fill="none">
															<path
																d="M10.0001 10.3857C11.1853 10.3857 12.3425 9.66665 13.2588 8.36094C14.0674 7.20866 14.5501 5.78399 14.5501 4.54995C14.5502 2.04112 12.509 0 10.0001 0C7.49131 0 5.4502 2.04112 5.4502 4.54995C5.4502 5.78399 5.9329 7.20866 6.74151 8.36094C7.65775 9.66665 8.81503 10.3857 10.0001 10.3857ZM10.0001 0.741937C12.0999 0.741937 13.8082 2.45022 13.8082 4.54995C13.8082 5.62106 13.3649 6.91802 12.6515 7.93477C11.8893 9.02087 10.923 9.6438 10.0001 9.6438C9.07733 9.6438 8.11098 9.02087 7.34881 7.93477C6.63537 6.91802 6.19213 5.62106 6.19213 4.54995C6.19213 2.45022 7.90042 0.741937 10.0001 0.741937Z"
																fill={active ? 'white' : 'black'}
															/>
															<path
																d="M16.6675 12.421C15.8658 11.1768 14.7372 10.1836 13.4036 9.54879C13.2619 9.48137 13.0933 9.51031 12.9822 9.62105C12.0883 10.5124 11.0571 10.9835 9.99994 10.9835C8.94263 10.9835 7.91154 10.5124 7.01825 9.6211C6.90715 9.51026 6.73839 9.48127 6.59678 9.54874C5.26317 10.1836 4.13444 11.1768 3.33265 12.4209C2.50905 13.6989 2.07373 15.1816 2.07373 16.7086V16.7151C2.07373 16.8197 2.11795 16.9195 2.19546 16.9899C4.336 18.9311 7.10767 20.0002 9.99989 20.0002C12.8921 20.0002 15.6637 18.9311 17.8043 16.9899C17.8818 16.9195 17.9261 16.8198 17.9261 16.7151V16.7086C17.9262 15.1816 17.4909 13.6989 16.6675 12.421ZM9.99994 19.2583C7.34772 19.2583 4.80366 18.2979 2.8174 16.5506C2.84624 15.2223 3.23852 13.9367 3.95632 12.8229C4.63727 11.7663 5.5781 10.9094 6.68798 10.3321C7.67946 11.2448 8.81952 11.7254 9.99994 11.7254C11.1802 11.7254 12.3204 11.2447 13.3124 10.332C14.4222 10.9093 15.363 11.7662 16.0438 12.8228C16.7615 13.9366 17.1536 15.2221 17.1825 16.5505C15.1962 18.2979 12.6522 19.2583 9.99994 19.2583Z"
																fill={active ? 'white' : 'black'}
															/>
														</svg>
														{t(tKey('personalInfo'))}
													</a>
												)}
											</Menu.Item>
											<Menu.Item>
												{({ active }) => (
													<a
														href="/change-password"
														className={clsx(
															!active ? 'bg-white text-black' : 'bg-[#5964D3] text-white',
															'flex items-center gap-x-2.5 px-4 py-2 font-nunito font-normal cursor-pointer'
														)}>
														<svg
															xmlns="http://www.w3.org/2000/svg"
															width="24"
															height="24"
															viewBox="0 0 24 24"
															fill="none">
															<path
																d="M10.2824 10.6752C9.3646 10.6752 8.57888 10.3484 7.92526 9.69479C7.27165 9.04117 6.94484 8.25544 6.94484 7.3376C6.94484 6.41976 7.27165 5.63403 7.92526 4.98042C8.57888 4.32681 9.3646 4 10.2824 4C11.2003 4 11.986 4.32681 12.6396 4.98042C13.2932 5.63403 13.62 6.41976 13.62 7.3376C13.62 8.25544 13.2932 9.04117 12.6396 9.69479C11.986 10.3484 11.2003 10.6752 10.2824 10.6752ZM3.00024 19.3283C2.44796 19.3283 2.00024 18.8805 2.00024 18.3283V17.7213C2.00024 17.1856 2.13416 16.7375 2.40199 16.3769C2.66983 16.0164 3.05097 15.7228 3.54543 15.4962C4.53435 15.0223 5.52327 14.636 6.51219 14.3373C7.50111 14.0386 8.75786 13.8892 10.2824 13.8892H10.2925C10.5269 13.8892 10.6869 14.1236 10.6378 14.3528C10.6257 14.4092 10.6129 14.464 10.5992 14.5173C10.5625 14.6603 10.4301 14.7545 10.2824 14.7545C8.92268 14.7545 7.74834 14.8833 6.75942 15.1408C5.7705 15.3983 4.84339 15.764 3.97808 16.2379C3.54543 16.4645 3.25185 16.6911 3.09733 16.9178C2.94281 17.1444 2.86555 17.4122 2.86555 17.7213C2.86555 18.1309 3.19761 18.4629 3.60724 18.4629H10.1988C10.4702 18.4629 10.7114 18.6366 10.7924 18.8956C10.8561 19.0997 10.7108 19.3283 10.497 19.3283H3.00024ZM18.3447 19.73C18.1715 19.73 18.0267 19.5984 18.0103 19.426L17.9723 19.0266C17.9389 18.676 17.6696 18.4012 17.3389 18.2801C17.1765 18.2205 17.0185 18.1476 16.8649 18.0612C16.7103 17.9742 16.5647 17.8759 16.4282 17.7662C16.1512 17.5437 15.7772 17.4474 15.4514 17.5894L15.0685 17.7563C14.912 17.8245 14.7293 17.7652 14.6428 17.6181C14.5538 17.4668 14.5957 17.2725 14.739 17.1713L15.0408 16.9583C15.3287 16.7551 15.4219 16.378 15.3498 16.033C15.3092 15.8385 15.2888 15.639 15.2888 15.4344C15.2888 15.2316 15.3088 15.0338 15.3487 14.8411C15.4217 14.4887 15.3382 14.1042 15.0556 13.8815L14.7501 13.6408C14.6161 13.5352 14.5807 13.347 14.6672 13.2C14.7567 13.0478 14.9476 12.9891 15.1071 13.0647L15.4523 13.2282C15.7725 13.3798 16.1483 13.2789 16.4275 13.061C16.5568 12.96 16.6975 12.8704 16.8495 12.7921C17.0087 12.7101 17.1713 12.6405 17.3374 12.5833C17.6704 12.4687 17.9389 12.1927 17.9723 11.8421L18.0103 11.4428C18.0267 11.2704 18.1715 11.1388 18.3447 11.1388C18.5208 11.1388 18.6671 11.2749 18.6796 11.4507L18.7076 11.8419C18.7325 12.1908 18.9967 12.4692 19.3275 12.583C19.4938 12.6402 19.6567 12.7099 19.8162 12.7921C19.9682 12.8704 20.1089 12.96 20.2382 13.061C20.5175 13.2789 20.8933 13.3798 21.2134 13.2282L21.5586 13.0647C21.7182 12.9891 21.909 13.0478 21.9986 13.2C22.085 13.347 22.0496 13.5352 21.9157 13.6408L21.6084 13.8828C21.3264 14.105 21.2419 14.488 21.3154 14.8394C21.3564 15.0355 21.3769 15.2354 21.3769 15.4393C21.3769 15.6419 21.3566 15.8398 21.3162 16.0331C21.2439 16.378 21.337 16.7551 21.6249 16.9583L21.9267 17.1713C22.0701 17.2725 22.1119 17.4668 22.0229 17.6181C21.9364 17.7652 21.7537 17.8245 21.5973 17.7563L21.2143 17.5894C20.8885 17.4474 20.5146 17.5437 20.2375 17.7662C20.101 17.8759 19.9554 17.9742 19.8008 18.0612C19.647 18.1477 19.4887 18.2208 19.3259 18.2804C18.9974 18.4007 18.7325 18.6779 18.7076 19.0269L18.6796 19.4181C18.6671 19.5938 18.5208 19.73 18.3447 19.73ZM18.3202 17.5976C18.9158 17.5976 19.4248 17.3856 19.8471 16.9614C20.2695 16.5372 20.4807 16.0273 20.4807 15.4316C20.4807 14.836 20.2686 14.327 19.8444 13.9046C19.4202 13.4823 18.9103 13.2711 18.3147 13.2711C17.719 13.2711 17.21 13.4832 16.7877 13.9074C16.3653 14.3316 16.1542 14.8415 16.1542 15.4371C16.1542 16.0328 16.3662 16.5418 16.7904 16.9641C17.2146 17.3865 17.7245 17.5976 18.3202 17.5976ZM10.2824 9.8099C10.9623 9.8099 11.5443 9.56782 12.0285 9.08366C12.5127 8.59951 12.7547 8.01749 12.7547 7.3376C12.7547 6.65772 12.5127 6.0757 12.0285 5.59154C11.5443 5.10738 10.9623 4.8653 10.2824 4.8653C9.60256 4.8653 9.02054 5.10738 8.53638 5.59154C8.05223 6.0757 7.81015 6.65772 7.81015 7.3376C7.81015 8.01749 8.05223 8.59951 8.53638 9.08366C9.02054 9.56782 9.60256 9.8099 10.2824 9.8099Z"
																fill={active ? 'white' : 'black'}
															/>
														</svg>
														{t(tKey('settings'))}
													</a>
												)}
											</Menu.Item>
											<Menu.Item>
												{({ active }) => (
													<div
														onClick={() =>
															isMobile ? navigate('/support') : setIsSupportVisible(true)
														}
														className={clsx(
															!active ? 'bg-white text-black' : 'bg-[#5964D3] text-white',
															'flex items-center gap-x-2.5 px-4 py-2 font-nunito font-normal cursor-pointer'
														)}>
														<svg
															xmlns="http://www.w3.org/2000/svg"
															width="20"
															height="20"
															viewBox="0 0 20 20"
															fill="none">
															<path
																d="M10.025 2.42224C9.97832 2.42208 9.93219 2.43238 9.89001 2.45239C9.84783 2.4724 9.81067 2.50161 9.78126 2.53786C9.66876 2.67849 8.40626 4.25036 7.05313 6.24411C7.2575 5.84341 7.36456 5.40018 7.36563 4.95036C7.36251 3.43786 4.97188 0.453489 4.68751 0.115989C4.6582 0.0800495 4.62126 0.0510831 4.57938 0.0311902C4.53749 0.0112973 4.49169 0.000976563 4.44532 0.000976562C4.39895 0.000976563 4.35316 0.0112973 4.31127 0.0311902C4.26938 0.0510831 4.23244 0.0800495 4.20313 0.115989C3.94063 0.453489 1.56251 3.43786 1.56251 4.95036C1.56109 5.54284 1.74118 6.12155 2.07855 6.6086C2.41592 7.09565 2.89438 7.46768 3.44954 7.67463C4.0047 7.88158 4.60994 7.91353 5.1838 7.76616C5.75766 7.6188 6.27262 7.2992 6.65938 6.85036C5.14688 9.15661 3.65313 11.8504 3.65313 13.591C3.65313 15.2834 4.32544 16.9065 5.52216 18.1032C6.71887 19.2999 8.34197 19.9722 10.0344 19.9722C11.7268 19.9722 13.3499 19.2999 14.5466 18.1032C15.7433 16.9065 16.4156 15.2834 16.4156 13.591C16.4156 10.1535 10.5281 2.84724 10.2781 2.53786C10.2477 2.50035 10.2091 2.47038 10.1652 2.45032C10.1212 2.43026 10.0733 2.42065 10.025 2.42224ZM4.45626 7.23161C3.85366 7.22749 3.27709 6.98543 2.85215 6.55815C2.42721 6.13086 2.18832 5.55298 2.18751 4.95036C2.18751 3.97536 3.65001 1.87536 4.45626 0.819114C5.26563 1.86599 6.73751 3.97536 6.73751 4.95036C6.73668 5.55513 6.49607 6.1349 6.06843 6.56254C5.64079 6.99018 5.06103 7.23079 4.45626 7.23161ZM10.025 19.3472C8.49886 19.3456 7.0357 18.7386 5.95655 17.6594C4.8774 16.5803 4.27041 15.1171 4.26876 13.591C4.26876 10.7629 8.90313 4.67224 10.025 3.23786C11.15 4.68786 15.7813 10.7597 15.7813 13.591C15.7796 15.1171 15.1726 16.5803 14.0935 17.6594C13.0143 18.7386 11.5512 19.3456 10.025 19.3472Z"
																fill={active ? 'white' : 'black'}
															/>
															<path
																d="M8.61885 10.625V12.3312H6.9126C6.82972 12.3312 6.75023 12.3642 6.69163 12.4228C6.63302 12.4814 6.6001 12.5609 6.6001 12.6437V14.8312C6.6001 14.9141 6.63302 14.9936 6.69163 15.0522C6.75023 15.1108 6.82972 15.1437 6.9126 15.1437H8.61885V16.8531C8.61885 16.936 8.65177 17.0155 8.71038 17.0741C8.76898 17.1327 8.84847 17.1656 8.93135 17.1656H11.1188C11.2017 17.1656 11.2812 17.1327 11.3398 17.0741C11.3984 17.0155 11.4313 16.936 11.4313 16.8531V15.1406H13.1407C13.2236 15.1406 13.3031 15.1077 13.3617 15.0491C13.4203 14.9905 13.4532 14.911 13.4532 14.8281V12.6406C13.4532 12.5577 13.4203 12.4783 13.3617 12.4197C13.3031 12.361 13.2236 12.3281 13.1407 12.3281H11.4313V10.625C11.4313 10.5421 11.3984 10.4626 11.3398 10.404C11.2812 10.3454 11.2017 10.3125 11.1188 10.3125H8.93135C8.84847 10.3125 8.76898 10.3454 8.71038 10.404C8.65177 10.4626 8.61885 10.5421 8.61885 10.625ZM9.24385 12.6437V10.9375H10.8063V12.6437C10.8063 12.7266 10.8393 12.8061 10.8979 12.8647C10.9565 12.9233 11.036 12.9562 11.1188 12.9562H12.8282V14.5187H11.1188C11.036 14.5187 10.9565 14.5517 10.8979 14.6103C10.8393 14.6689 10.8063 14.7484 10.8063 14.8312V16.5406H9.24385V14.8281C9.24385 14.7452 9.21092 14.6658 9.15232 14.6072C9.09371 14.5485 9.01423 14.5156 8.93135 14.5156H7.2251V12.9531H8.93135C9.01423 12.9531 9.09371 12.9202 9.15232 12.8616C9.21092 12.803 9.24385 12.7235 9.24385 12.6406V12.6437Z"
																fill={active ? 'white' : 'black'}
															/>
															<path
																d="M16.7625 2.37478C16.7331 2.33884 16.6962 2.30987 16.6543 2.28998C16.6124 2.27009 16.5666 2.25977 16.5203 2.25977C16.4739 2.25977 16.4281 2.27009 16.3862 2.28998C16.3443 2.30987 16.3074 2.33884 16.2781 2.37478C16.1031 2.58728 14.5906 4.48728 14.5906 5.46228C14.5906 5.97365 14.7937 6.46407 15.1553 6.82567C15.5169 7.18726 16.0073 7.3904 16.5187 7.3904C17.0301 7.3904 17.5205 7.18726 17.8821 6.82567C18.2437 6.46407 18.4468 5.97365 18.4468 5.46228C18.4375 4.48728 16.9343 2.58728 16.7625 2.37478ZM16.5187 6.7654C16.1731 6.7654 15.8416 6.62811 15.5973 6.38373C15.3529 6.13934 15.2156 5.80789 15.2156 5.46228C15.2156 4.9654 15.9375 3.84665 16.5187 3.0779C17.1 3.84665 17.8218 4.9529 17.8218 5.46228C17.8218 5.80789 17.6845 6.13934 17.4402 6.38373C17.1958 6.62811 16.8643 6.7654 16.5187 6.7654Z"
																fill={active ? 'white' : 'black'}
															/>
														</svg>
														{t(tKey('helpAndSupport'))}
													</div>
												)}
											</Menu.Item>
											<Menu.Item>
												{({ active }) => (
													<span
														onClick={() => authService.logout()}
														className={clsx(
															!active ? 'bg-white text-black' : 'bg-[#5964D3] text-white',
															'flex items-center gap-x-2.5 px-5 py-2 font-nunito font-normal cursor-pointer'
														)}>
														<svg
															xmlns="http://www.w3.org/2000/svg"
															width="20"
															height="20"
															viewBox="0 0 20 20"
															fill="none">
															<g clipPath="url(#clip0_1345_17121)">
																<path
																	d="M10.125 15.75H7.125C6.918 15.75 6.75 15.582 6.75 15.375C6.75 15.168 6.918 15 7.125 15H10.125C10.7453 15 11.25 14.4953 11.25 13.875V10.125C11.25 9.918 11.418 9.75 11.625 9.75C11.832 9.75 12 9.918 12 10.125V13.875C12 14.9085 11.1593 15.75 10.125 15.75Z"
																	fill={active ? 'white' : 'black'}
																/>
																<path
																	d="M17.625 8.25H10.125C9.918 8.25 9.75 8.082 9.75 7.875C9.75 7.668 9.918 7.5 10.125 7.5H17.625C17.832 7.5 18 7.668 18 7.875C18 8.082 17.832 8.25 17.625 8.25Z"
																	fill={active ? 'white' : 'black'}
																/>
																<path
																	d="M14.6249 11.2497C14.5289 11.2497 14.4329 11.2129 14.3594 11.1402C14.2132 10.9939 14.2132 10.7562 14.3594 10.6099L17.0939 7.87541L14.3594 5.14091C14.2132 4.99466 14.2132 4.75691 14.3594 4.61066C14.5057 4.46441 14.7434 4.46441 14.8897 4.61066L17.8897 7.61066C18.0359 7.75691 18.0359 7.99466 17.8897 8.14091L14.8897 11.1409C14.8169 11.2129 14.7209 11.2497 14.6249 11.2497Z"
																	fill={active ? 'white' : 'black'}
																/>
																<path
																	d="M6 18C5.835 18 5.67375 17.9722 5.5215 17.9183L1.029 16.4205C0.414 16.2157 0 15.6442 0 15V1.5C0 0.67275 0.67275 0 1.5 0C1.6665 0 1.8285 0.02775 1.97925 0.0825L6.471 1.5795C7.086 1.7835 7.5 2.355 7.5 3V16.5C7.5 17.3272 6.82725 18 6 18ZM1.5 0.75C1.086 0.75 0.75 1.08675 0.75 1.5V15C0.75 15.321 0.957 15.606 1.266 15.7095L5.766 17.2095C6.258 17.3842 6.75 16.9905 6.75 16.5V3C6.75 2.67825 6.543 2.39325 6.234 2.29125L1.734 0.79125C1.65675 0.7635 1.578 0.75 1.5 0.75Z"
																	fill={active ? 'white' : 'black'}
																/>
																<path
																	d="M11.625 6C11.418 6 11.25 5.832 11.25 5.625V1.875C11.25 1.25475 10.7452 0.75 10.125 0.75H1.5C1.293 0.75 1.125 0.582 1.125 0.375C1.125 0.168 1.293 0 1.5 0H10.125C11.1593 0 12 0.8415 12 1.875V5.625C12 5.832 11.832 6 11.625 6Z"
																	fill={active ? 'white' : 'black'}
																/>
															</g>
															<defs>
																<clipPath id="clip0_1345_17121">
																	<rect width="18" height="18" fill="white" />
																</clipPath>
															</defs>
														</svg>
														{t(tKey('signout'))}
													</span>
												)}
											</Menu.Item>
										</Menu.Items>
									</Transition>
								</Menu>
							</div>
						</div>
					</div>
					<MobileMenu
						navigationItems={navigation}
						isOpen={mobileMenuOpen}
						onClose={() => setMobileMenuOpen(false)}
					/>
				</>
			)}
		</Disclosure>
	)
}

export const HomeHeader = () => {
	const navigate = useNavigate()
	const { t, i18n } = useTranslation()
	const isMobile = useIsMobile()
	const [isMenuOpen, setMenuOpen] = useState(false)

	const changeLanguage = (lng: string) => {
		i18n.changeLanguage(lng)
	}

	const [scrolled, setScrolled] = useState(false)

	useEffect(() => {
		const onScroll = () => setScrolled(window.scrollY > 0)
		window.addEventListener('scroll', onScroll)
		return () => window.removeEventListener('scroll', onScroll)
	}, [])

	return (
		<Disclosure as="nav" className={`lg:py-6 bg-white py-2 lg:px-[60px] px-[20px] z-50 ${scrolled ? 'fixed top-0 left-0 z-50 w-full bg-white' : 'relative'}`}>
			<div className="mx-auto w-full">
				<div className="w-full flex items-center h-12 justify-between">
					<div onClick={() => navigate('/')} className="flex-grow shrink-0 flex cursor-pointer">
						<img className="w-48" src={HomeLogo} alt="Your Company" />
					</div>

					{!isMobile ? (
						<div className="flex items-center space-x-2 md:space-x-4">
							<LanguageMenu
								value={i18n.language || window.localStorage.i18nextLng}
								onChange={changeLanguage}
								options={['en', 'de']}
								className="text-xs !text-black"
							/>
							<Link
								to="/for-business"
								// target="_blank"
								className="text-black pr-8 border-r-[3px] border-r-[#D2C7C7] md:pl-5 py-0.5 font-normal text-xs lg:text-base">
								{t('home.buttons.registerBusiness')}
							</Link>
							<Link
								to="/auth"
								className="text-white bg-[#6E00B7] cursor-pointer px-3 py-2.5 rounded-md text-md font-normal uppercase">
								{t(('navigations.labels.login'))}
							</Link>
						</div>
					) : (
						<button onClick={() => setMenuOpen(true)} className="text-black focus:outline-none">
							<Bars3Icon className="h-6 w-6" />
						</button>
					)}
				</div>
			</div>

			{/* Mobile Menu - Custom Styled */}
			{isMobile && isMenuOpen && (
				<div className="fixed top-0 left-0 w-full h-full z-50 bg-[#f2f2f2] overflow-y-auto px-4 py-6">
					{/* Close Icon */}
					<button
						onClick={() => setMenuOpen(false)}
						className="absolute top-5 right-5 text-black focus:outline-none">
						<XMarkIcon className="h-6 w-6" />
					</button>

					<h2 className="text-3xl font-semibold mb-8 mt-14">For customers</h2>

					{/* First Card */}
					<div className="bg-white rounded-xl p-6 space-y-6">
						<Link
							to="/auth"
							onClick={() => setMenuOpen(false)}
							className="flex justify-between items-center text-xl font-medium text-[#6C4CF1]">
							Log in or sign up
							<ChevronRightIcon className="h-5 w-5 text-black" />
						</Link>

						<Link
							to="/download"
							onClick={() => setMenuOpen(false)}
							className="flex justify-between items-center text-xl text-black">
							Download the app
							<ChevronRightIcon className="h-5 w-5 text-black" />
						</Link>

						<Link
							to="/support"
							onClick={() => setMenuOpen(false)}
							className="flex justify-between items-center text-xl text-black">
							Help and support
							<ChevronRightIcon className="h-5 w-5 text-black" />
						</Link>

						{/* Language Menu */}
						<div className="flex justify-between items-center text-xl text-black !my-4">
							<div className="flex items-center space-x-2">
								{/* <span role="img" aria-label="flag">
									🇬🇧
								</span>
								<span>{i18n.language.toUpperCase()}</span> */}
								Language
							</div>
							<LanguageMenu
								value={i18n.language || window.localStorage.i18nextLng}
								onChange={changeLanguage}
								options={['en', 'de']}
								className="text-sm"
							/>
						</div>
					</div>

					{/* Second Card */}
					<div className="bg-white rounded-xl p-6 mt-6">
						<Link
							to="https://www.stylingcorner.pro/"
							target="_blank"
							onClick={() => setMenuOpen(false)}
							className="flex justify-between items-center text-[16px] font-semibold text-black">
							{t('home.buttons.registerBusiness')}
							<ArrowRightIcon className="h-5 w-5 text-black" />
						</Link>
					</div>
				</div>
			)}
		</Disclosure>
	)
}

interface MobileMenuProps extends HeaderProps {
	isOpen: boolean
	onLogoClick?: () => void
	onClose: () => void
}

const MobileMenu = ({ navigationItems, isOpen, onLogoClick, onClose }: MobileMenuProps) => {
	const user = useAppSelector(state => state.auth)
	const profilePicture = useAppSelector(state => state.user.profile_url)
	const { t, i18n } = useTranslation()
	const tKey = getTKey('header')
	const changeLanguage = (lng: string) => {
		i18n.changeLanguage(lng)
	}
	return (
		<Dialog as="div" className="lg:hidden" open={isOpen} onClose={onClose}>
			<div className="fixed inset-0" />
			<Dialog.Panel className="fixed px-4 inset-y-0 pb-6 right-0 z-[999] w-full overflow-y-auto bg-[#f2f2f2] sm:ring-1 sm:ring-gray-900/10">
				<div className="flex py-[17px] items-center justify-between">
					<div
						onClick={() => (onLogoClick ? onLogoClick() : undefined)}
						className="cursor-pointer -m-1.5 p-1.5">
						{/* <span className="sr-only">Styling Corner</span>
						<img className="w-[110px]" src={AppointoGreenIcon} alt="" /> */}
					</div>
					<button
						type="button"
						className="-m-2.5 rounded-md p-2.5 pr-1 mr-px text-black"
						onClick={onClose}>
						<span className="sr-only">Close menu</span>
						<XMarkIcon className="h-5 w-5 text-black" aria-hidden="true" />
					</button>
				</div>
				<div className="mt-12 flow-root">
					<div className={clsx(user.accessToken ? '-my-5' : '-my-10')}>
						{user.accessToken && (
							<div className="flex items-center gap-x-2.5 pl-5 py-8 pt-1 border-b border-[#D3E3F1]">
								{/* <img
									className="h-8 w-8 rounded-full object-cover"
									src={profilePicture === 'crm' ? ProfilePhotoIcon : profilePicture}
								/> */}
								<div className="flex flex-col gap-y-[6px]">
									<p className="text-black font-semibold leading-4 text-3xl">
										{user.fname + ' ' + user.lname}
									</p>
									<p className="text-black text-lg">{user.email}</p>
								</div>
							</div>
						)}
						<div className="bg-white rounded-xl p-6 space-y-6">
							{navigationItems?.map(item => (
								<div key={item.name} className="flex items-center justify-between">
									<a href={item.href} className="text-xl font-semibold text-black">
										<span className="flex gap-x-3.5">
											{item.icon}
											{item.name}
										</span>
									</a>
									<ChevronRightIcon className="h-4 w-4 text-black" />
								</div>
							))}
						</div>

						<div className="bg-white rounded-xl p-6 space-y-6 mt-6">
							<Link
								to="/user/edit"
								className="flex justify-between items-center text-xl font-medium text-black">
								<span className="flex gap-x-3.5">
									<svg
										xmlns="http://www.w3.org/2000/svg"
										width="20"
										height="20"
										viewBox="0 0 20 20"
										fill="none">
										<path
											d="M10.0001 10.3857C11.1853 10.3857 12.3425 9.66665 13.2588 8.36094C14.0674 7.20866 14.5501 5.78399 14.5501 4.54995C14.5502 2.04112 12.509 0 10.0001 0C7.49131 0 5.4502 2.04112 5.4502 4.54995C5.4502 5.78399 5.9329 7.20866 6.74151 8.36094C7.65775 9.66665 8.81503 10.3857 10.0001 10.3857ZM10.0001 0.741937C12.0999 0.741937 13.8082 2.45022 13.8082 4.54995C13.8082 5.62106 13.3649 6.91802 12.6515 7.93477C11.8893 9.02087 10.923 9.6438 10.0001 9.6438C9.07733 9.6438 8.11098 9.02087 7.34881 7.93477C6.63537 6.91802 6.19213 5.62106 6.19213 4.54995C6.19213 2.45022 7.90042 0.741937 10.0001 0.741937Z"
											fill={'black'}
										/>
										<path
											d="M16.6675 12.421C15.8658 11.1768 14.7372 10.1836 13.4036 9.54879C13.2619 9.48137 13.0933 9.51031 12.9822 9.62105C12.0883 10.5124 11.0571 10.9835 9.99994 10.9835C8.94263 10.9835 7.91154 10.5124 7.01825 9.6211C6.90715 9.51026 6.73839 9.48127 6.59678 9.54874C5.26317 10.1836 4.13444 11.1768 3.33265 12.4209C2.50905 13.6989 2.07373 15.1816 2.07373 16.7086V16.7151C2.07373 16.8197 2.11795 16.9195 2.19546 16.9899C4.336 18.9311 7.10767 20.0002 9.99989 20.0002C12.8921 20.0002 15.6637 18.9311 17.8043 16.9899C17.8818 16.9195 17.9261 16.8198 17.9261 16.7151V16.7086C17.9262 15.1816 17.4909 13.6989 16.6675 12.421ZM9.99994 19.2583C7.34772 19.2583 4.80366 18.2979 2.8174 16.5506C2.84624 15.2223 3.23852 13.9367 3.95632 12.8229C4.63727 11.7663 5.5781 10.9094 6.68798 10.3321C7.67946 11.2448 8.81952 11.7254 9.99994 11.7254C11.1802 11.7254 12.3204 11.2447 13.3124 10.332C14.4222 10.9093 15.363 11.7662 16.0438 12.8228C16.7615 13.9366 17.1536 15.2221 17.1825 16.5505C15.1962 18.2979 12.6522 19.2583 9.99994 19.2583Z"
											fill={'black'}
										/>
									</svg>
									{t(tKey('personalInfo'))}
								</span>
								<ChevronRightIcon className="h-5 w-5 text-black" />
							</Link>

							<Link
								to="/change-password"
								className="flex justify-between items-center text-xl text-black">
								<span className="flex gap-x-3.5">
									<svg
										xmlns="http://www.w3.org/2000/svg"
										width="24"
										height="24"
										viewBox="0 0 24 24"
										fill="none">
										<path
											d="M10.2824 10.6752C9.3646 10.6752 8.57888 10.3484 7.92526 9.69479C7.27165 9.04117 6.94484 8.25544 6.94484 7.3376C6.94484 6.41976 7.27165 5.63403 7.92526 4.98042C8.57888 4.32681 9.3646 4 10.2824 4C11.2003 4 11.986 4.32681 12.6396 4.98042C13.2932 5.63403 13.62 6.41976 13.62 7.3376C13.62 8.25544 13.2932 9.04117 12.6396 9.69479C11.986 10.3484 11.2003 10.6752 10.2824 10.6752ZM3.00024 19.3283C2.44796 19.3283 2.00024 18.8805 2.00024 18.3283V17.7213C2.00024 17.1856 2.13416 16.7375 2.40199 16.3769C2.66983 16.0164 3.05097 15.7228 3.54543 15.4962C4.53435 15.0223 5.52327 14.636 6.51219 14.3373C7.50111 14.0386 8.75786 13.8892 10.2824 13.8892H10.2925C10.5269 13.8892 10.6869 14.1236 10.6378 14.3528C10.6257 14.4092 10.6129 14.464 10.5992 14.5173C10.5625 14.6603 10.4301 14.7545 10.2824 14.7545C8.92268 14.7545 7.74834 14.8833 6.75942 15.1408C5.7705 15.3983 4.84339 15.764 3.97808 16.2379C3.54543 16.4645 3.25185 16.6911 3.09733 16.9178C2.94281 17.1444 2.86555 17.4122 2.86555 17.7213C2.86555 18.1309 3.19761 18.4629 3.60724 18.4629H10.1988C10.4702 18.4629 10.7114 18.6366 10.7924 18.8956C10.8561 19.0997 10.7108 19.3283 10.497 19.3283H3.00024ZM18.3447 19.73C18.1715 19.73 18.0267 19.5984 18.0103 19.426L17.9723 19.0266C17.9389 18.676 17.6696 18.4012 17.3389 18.2801C17.1765 18.2205 17.0185 18.1476 16.8649 18.0612C16.7103 17.9742 16.5647 17.8759 16.4282 17.7662C16.1512 17.5437 15.7772 17.4474 15.4514 17.5894L15.0685 17.7563C14.912 17.8245 14.7293 17.7652 14.6428 17.6181C14.5538 17.4668 14.5957 17.2725 14.739 17.1713L15.0408 16.9583C15.3287 16.7551 15.4219 16.378 15.3498 16.033C15.3092 15.8385 15.2888 15.639 15.2888 15.4344C15.2888 15.2316 15.3088 15.0338 15.3487 14.8411C15.4217 14.4887 15.3382 14.1042 15.0556 13.8815L14.7501 13.6408C14.6161 13.5352 14.5807 13.347 14.6672 13.2C14.7567 13.0478 14.9476 12.9891 15.1071 13.0647L15.4523 13.2282C15.7725 13.3798 16.1483 13.2789 16.4275 13.061C16.5568 12.96 16.6975 12.8704 16.8495 12.7921C17.0087 12.7101 17.1713 12.6405 17.3374 12.5833C17.6704 12.4687 17.9389 12.1927 17.9723 11.8421L18.0103 11.4428C18.0267 11.2704 18.1715 11.1388 18.3447 11.1388C18.5208 11.1388 18.6671 11.2749 18.6796 11.4507L18.7076 11.8419C18.7325 12.1908 18.9967 12.4692 19.3275 12.583C19.4938 12.6402 19.6567 12.7099 19.8162 12.7921C19.9682 12.8704 20.1089 12.96 20.2382 13.061C20.5175 13.2789 20.8933 13.3798 21.2134 13.2282L21.5586 13.0647C21.7182 12.9891 21.909 13.0478 21.9986 13.2C22.085 13.347 22.0496 13.5352 21.9157 13.6408L21.6084 13.8828C21.3264 14.105 21.2419 14.488 21.3154 14.8394C21.3564 15.0355 21.3769 15.2354 21.3769 15.4393C21.3769 15.6419 21.3566 15.8398 21.3162 16.0331C21.2439 16.378 21.337 16.7551 21.6249 16.9583L21.9267 17.1713C22.0701 17.2725 22.1119 17.4668 22.0229 17.6181C21.9364 17.7652 21.7537 17.8245 21.5973 17.7563L21.2143 17.5894C20.8885 17.4474 20.5146 17.5437 20.2375 17.7662C20.101 17.8759 19.9554 17.9742 19.8008 18.0612C19.647 18.1477 19.4887 18.2208 19.3259 18.2804C18.9974 18.4007 18.7325 18.6779 18.7076 19.0269L18.6796 19.4181C18.6671 19.5938 18.5208 19.73 18.3447 19.73ZM18.3202 17.5976C18.9158 17.5976 19.4248 17.3856 19.8471 16.9614C20.2695 16.5372 20.4807 16.0273 20.4807 15.4316C20.4807 14.836 20.2686 14.327 19.8444 13.9046C19.4202 13.4823 18.9103 13.2711 18.3147 13.2711C17.719 13.2711 17.21 13.4832 16.7877 13.9074C16.3653 14.3316 16.1542 14.8415 16.1542 15.4371C16.1542 16.0328 16.3662 16.5418 16.7904 16.9641C17.2146 17.3865 17.7245 17.5976 18.3202 17.5976ZM10.2824 9.8099C10.9623 9.8099 11.5443 9.56782 12.0285 9.08366C12.5127 8.59951 12.7547 8.01749 12.7547 7.3376C12.7547 6.65772 12.5127 6.0757 12.0285 5.59154C11.5443 5.10738 10.9623 4.8653 10.2824 4.8653C9.60256 4.8653 9.02054 5.10738 8.53638 5.59154C8.05223 6.0757 7.81015 6.65772 7.81015 7.3376C7.81015 8.01749 8.05223 8.59951 8.53638 9.08366C9.02054 9.56782 9.60256 9.8099 10.2824 9.8099Z"
											fill={'black'}
										/>
									</svg>
									{t(tKey('settings'))}
								</span>
								<ChevronRightIcon className="h-5 w-5 text-black" />
							</Link>

							{/* <Link
								to="/download"
								className="flex justify-between items-center text-xl text-black">
								{t(tKey('helpAndSupport'))}
								<ChevronRightIcon className="h-5 w-5 text-black" />
							</Link> */}

							<Link
								to="/support"
								className="flex justify-between items-center text-xl text-black"
								onClick={() => authService.logout()}>
								<span className="flex gap-x-3.5">
									<svg
										xmlns="http://www.w3.org/2000/svg"
										width="20"
										height="20"
										viewBox="0 0 20 20"
										fill="none">
										<g clipPath="url(#clip0_1345_17121)">
											<path
												d="M10.125 15.75H7.125C6.918 15.75 6.75 15.582 6.75 15.375C6.75 15.168 6.918 15 7.125 15H10.125C10.7453 15 11.25 14.4953 11.25 13.875V10.125C11.25 9.918 11.418 9.75 11.625 9.75C11.832 9.75 12 9.918 12 10.125V13.875C12 14.9085 11.1593 15.75 10.125 15.75Z"
												fill={'black'}
											/>
											<path
												d="M17.625 8.25H10.125C9.918 8.25 9.75 8.082 9.75 7.875C9.75 7.668 9.918 7.5 10.125 7.5H17.625C17.832 7.5 18 7.668 18 7.875C18 8.082 17.832 8.25 17.625 8.25Z"
												fill={'black'}
											/>
											<path
												d="M14.6249 11.2497C14.5289 11.2497 14.4329 11.2129 14.3594 11.1402C14.2132 10.9939 14.2132 10.7562 14.3594 10.6099L17.0939 7.87541L14.3594 5.14091C14.2132 4.99466 14.2132 4.75691 14.3594 4.61066C14.5057 4.46441 14.7434 4.46441 14.8897 4.61066L17.8897 7.61066C18.0359 7.75691 18.0359 7.99466 17.8897 8.14091L14.8897 11.1409C14.8169 11.2129 14.7209 11.2497 14.6249 11.2497Z"
												fill={'black'}
											/>
											<path
												d="M6 18C5.835 18 5.67375 17.9722 5.5215 17.9183L1.029 16.4205C0.414 16.2157 0 15.6442 0 15V1.5C0 0.67275 0.67275 0 1.5 0C1.6665 0 1.8285 0.02775 1.97925 0.0825L6.471 1.5795C7.086 1.7835 7.5 2.355 7.5 3V16.5C7.5 17.3272 6.82725 18 6 18ZM1.5 0.75C1.086 0.75 0.75 1.08675 0.75 1.5V15C0.75 15.321 0.957 15.606 1.266 15.7095L5.766 17.2095C6.258 17.3842 6.75 16.9905 6.75 16.5V3C6.75 2.67825 6.543 2.39325 6.234 2.29125L1.734 0.79125C1.65675 0.7635 1.578 0.75 1.5 0.75Z"
												fill={'black'}
											/>
											<path
												d="M11.625 6C11.418 6 11.25 5.832 11.25 5.625V1.875C11.25 1.25475 10.7452 0.75 10.125 0.75H1.5C1.293 0.75 1.125 0.582 1.125 0.375C1.125 0.168 1.293 0 1.5 0H10.125C11.1593 0 12 0.8415 12 1.875V5.625C12 5.832 11.832 6 11.625 6Z"
												fill={'black'}
											/>
										</g>
										<defs>
											<clipPath id="clip0_1345_17121">
												<rect width="18" height="18" fill="white" />
											</clipPath>
										</defs>
									</svg>
									{t(tKey('signout'))}
								</span>
								<ChevronRightIcon className="h-5 w-5 text-black" />
							</Link>

							{/* Language Menu */}
							<div className="flex justify-between items-center text-xl text-black !my-4">
								<div className="flex items-center space-x-2">
									{/* <span role="img" aria-label="flag">
										🇬🇧
									</span>
									<span>{i18n.language.toUpperCase()}</span> */}
									<span className="flex gap-x-3.5">
										<svg
											xmlns="http://www.w3.org/2000/svg"
											width="24"
											height="24"
											viewBox="0 0 24 24"
											fill="none">
											<circle cx="12" cy="12" r="10" stroke="black" strokeWidth="2" fill="none" />
											<ellipse
												cx="12"
												cy="12"
												rx="10"
												ry="4"
												stroke="black"
												strokeWidth="2"
												fill="none"
											/>
											<ellipse
												cx="12"
												cy="12"
												rx="4"
												ry="10"
												stroke="black"
												strokeWidth="2"
												fill="none"
											/>
										</svg>
										Language
									</span>
								</div>
								<LanguageMenu
									value={i18n.language || window.localStorage.i18nextLng}
									onChange={changeLanguage}
									options={['en', 'de']}
									className="text-sm"
								/>
							</div>
						</div>

						{/* Second Card */}
						<div className="bg-white rounded-xl p-6 my-6">
							<Link
								to="https://www.stylingcorner.pro/"
								target="_blank"
								className="flex justify-between items-center text-[16px] font-semibold text-black">
								{t('home.buttons.registerBusiness')}
								<ArrowRightIcon className="h-5 w-5 text-black" />
							</Link>
						</div>
					</div>
				</div>
			</Dialog.Panel>
		</Dialog>
	)
}
