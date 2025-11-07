import { useEffect, useState } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'

import { AuthOptions } from 'constants/constants'
import { useAppDispatch, useAppSelector } from 'hooks'
import { useLoadResources } from 'hooks/useLoadResources'
import { Articles } from 'pages/articles'
import { ArticleDetails } from 'pages/articles/details'
import { Auth } from 'pages/auth'
import Business from 'pages/business'
import { ChangePassword } from 'pages/change-password'
import { Chats } from 'pages/chats'
import { CompanyDetails } from 'pages/company'
import { CompanyAGB, CompanyConfirmationOfTreatment } from 'pages/company/agb'
import { Coupon } from 'pages/coupon'
import { DataCenter } from 'pages/datacenter'
import { DataCenterDetails } from 'pages/datacenter/details'
import { Gift } from 'pages/gift'
import { Home } from 'pages/home'
import { RelatedPersons } from 'pages/related-persons'
import { CreateOrEditPerson } from 'pages/related-persons/create'
import { Search } from 'pages/search'
import { MobileSupport } from 'pages/support'
import { UserAppointments } from 'pages/user/appointments'
import { CreateAppointment } from 'pages/user/appointments/create'
import { AppointmentDetails } from 'pages/user/appointments/details'
import { AppointmentError } from 'pages/user/appointments/error'
import { AppointmentSuccess } from 'pages/user/appointments/success'
import { Coupons } from 'pages/user/coupons'
import { UserDashboard } from 'pages/user/dashboard'
import { UserDocuments } from 'pages/user/documents'
import { EditUser } from 'pages/user/edit'
import { showBanner } from 'slices/banner'
import { ScrollToTop } from 'utils/scroll-to-top'

const Routing = () => {
	const dispatch = useAppDispatch()
	const auth = useAppSelector(state => state.auth)

	dispatch(showBanner())
	useLoadResources()

	useEffect(() => {
		let currentUrl = window.location.href
		const modifiedUrl = currentUrl.replace('www.', '')
		if (modifiedUrl !== currentUrl) {
			window.location.replace(modifiedUrl)
		}
	}, [])

	return (
		<BrowserRouter>
			<ScrollToTop>
				<Routes>
					<Route path="/" element={<Home />} />
					<Route path="/search-results" element={<Search />} />
					<Route path="/cancel" element={<Auth />} />
					<Route
						path="/auth"
						element={
							<PublicRoute auth={auth}>
								<Auth />
							</PublicRoute>
						}
					/>
					<Route
						path="/for-business"
						element={
							<PublicRoute auth={auth}>
								<Business />
							</PublicRoute>
						}
					/>
					<Route path="/articles">
						<Route index element={<Articles />} />
						<Route path=":id" element={<ArticleDetails />} />
					</Route>

					<Route path="datenschutzzentrum">
						<Route index element={<DataCenter />} />
						<Route path=":page" element={<DataCenterDetails />} />
					</Route>

					<Route path="user">
						<Route
							index
							element={
								<ProtectedRoute auth={auth}>
									<UserDashboard />
								</ProtectedRoute>
							}
						/>
						<Route
							path="incentives"
							element={
								<ProtectedRoute auth={auth}>
									<Coupons />
								</ProtectedRoute>
							}
						/>
						<Route path="appointments">
							<Route
								index
								element={
									<ProtectedRoute auth={auth}>
										<UserAppointments />
									</ProtectedRoute>
								}
							/>
							<Route
								path="details/:id"
								element={
									<ProtectedRoute auth={auth}>
										<AppointmentDetails />
									</ProtectedRoute>
								}
							/>
						</Route>
						<Route
							path="documents"
							element={
								<ProtectedRoute auth={auth}>
									<UserDocuments />
								</ProtectedRoute>
							}
						/>
						<Route
							path="edit"
							element={
								<ProtectedRoute auth={auth}>
									<EditUser />
								</ProtectedRoute>
							}
						/>
					</Route>
					<Route
						path="/change-password"
						element={
							<ProtectedRoute auth={auth}>
								<ChangePassword />
							</ProtectedRoute>
						}
					/>
					<Route path="related-persons">
						<Route
							index
							element={
								<ProtectedRoute auth={auth}>
									<RelatedPersons />
								</ProtectedRoute>
							}
						/>
						<Route
							path="create"
							element={
								<ProtectedRoute auth={auth}>
									<CreateOrEditPerson />
								</ProtectedRoute>
							}
						/>
						<Route
							path="edit/:id"
							element={
								<ProtectedRoute auth={auth}>
									<CreateOrEditPerson />
								</ProtectedRoute>
							}
						/>
					</Route>
					<Route
						path="/chats"
						element={
							<ProtectedRoute auth={auth}>
								<Chats />
							</ProtectedRoute>
						}
					/>
					<Route path="/create-appointment" element={<CreateAppointment />} />
					<Route
						path="/appointment-success/:id"
						element={
							<ProtectedRoute auth={auth}>
								<AppointmentSuccess />
							</ProtectedRoute>
						}
					/>
					<Route
						path="/appointment-error/:id"
						element={
							<ProtectedRoute auth={auth}>
								<AppointmentError />
							</ProtectedRoute>
						}
					/>
					<Route path="/incentives" element={<Coupon />} />
					<Route path="/geschenkgutschein" element={<Gift />} />
					<Route path="/company-details/:id" element={<CompanyDetails />} />
					<Route path="/company/:id/agb" element={<CompanyAGB />} />
					<Route path="/company/:id/confirmationOfTreatment" element={<CompanyConfirmationOfTreatment />} />
					<Route path="/support" element={<MobileSupport />} />
					<Route
						path="/company-partners"
						element={
							<iframe
								className="h-screen w-full"
								src="https://www.stylingcorner.pro/"
								title="Styling Corner Website"></iframe>
						}
					/>
				</Routes>
			</ScrollToTop>
		</BrowserRouter>
	)
}

type RouteProps = {
	auth?: AuthState
	redirectPath?: string
	children: JSX.Element
	customRedirect?: boolean
}

const ProtectedRoute = ({
	auth,
	children,
	customRedirect,
	redirectPath = `/auth?tab=${AuthOptions.LOGIN}`
}: RouteProps) => {
	if (!auth?.accessToken || customRedirect) {
		return <Navigate to={redirectPath} replace={true} />
	}

	return children
}

const PublicRoute = ({ auth, children, redirectPath = '/' }: RouteProps) => {
	const [shouldRedirect, setShouldRedirect] = useState(false)

	useEffect(() => {
		if (auth?.accessToken) {
			const timeout = setTimeout(() => {
				setShouldRedirect(true)
			}, 1000)
			return () => clearTimeout(timeout)
		}
	}, [auth])

	if (shouldRedirect) {
		return <Navigate to={redirectPath} replace />
	}

	return children
}

const RedirectToExternal = () => {
	window.location.href = 'https://stylingcorner.ch'
	return null
}

export default Routing
