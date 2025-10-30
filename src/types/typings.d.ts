type AppLang = 'en' | 'de'

type User = {
	fname: string
	lname: string
	gender: string
	birthDate: string
	address: string
	points_balance: number
	email: string
	emailVerified: boolean
	phoneVerified: boolean
	insuranceNumber: string
	pID: string
	password: string
	order_num: number
	phone: string
	source: string
	streetNumber: string
	country: string
	created: number
	status: boolean
	accessToken: string
	zip: string
	profile_url: string
	_id: string
}

interface Schedule {
	_id: string
	start: {
		hour: number
		minute: number
	}
	end: {
		hour: number
		minute: number
	}
	pause_start: {
		hour: number
		minute: number
	}
	pause_end: {
		hour: number
		minute: number
	}
	day: number
	type: string
	id_service: string
	id_company: string
}

type AuthState = {
	id: string
	email: string
	fname: string
	lname: string
	accessToken: string
}

interface Auth {
	username: string
	fname: string
	lname: string
	email: string
	gender: string
	phonenumber: string
	birthDate?: Date
	password: string
	confirmPassword: string
	agreement: string
}

interface SearchResult {
	about_company: string
	address: string
	address_no: string
	slider_url: string | null
	logo_url: string
	city: string
	company_name: string
	company_type: Array<string>
	average_rating: number
	country: string
	created: number
	email: string
	facebook: string
	fax: string
	gln_number: string
	gallery: string[]
	google_iframe: string
	google_map: string
	instagram: string
	is_active: string
	konkordac: string
	marketing: string
	mp: string
	phone: string
	services: Array<{ name: string; price: number; discount: number; is_discount_active: boolean }>
	signature: string
	total_reviews: number
	average_rating: number
	longitude: number | null
	latitude: number | null
	schedules: Schedule[]
	twitter: string
	website: string
	youtube: string
	zip: string
	_id: string
}

interface Company {
	address: string
	average_rating: number
	total_reviews: number
	city: string
	agb: string
	slider_url: string | null
	logo_url: string
	about_us: string
	transportation: string
	company_name: string
	company_type: string[]
	google_review_link: string
	address_no: string
	country: string
	created: number
	email: string
	payment_status: boolean
	facebook: string
	fax: string
	gallery: string[]
	gln_number: string
	google_iframe: string
	google_map: string
	instagram: string
	is_active: string
	konkordac: string
	marketing: string
	mp: string
	phone: string
	signature: string
	twitter: string
	website: string
	youtube: string
	zip: string
	about_company: string
	_id: string
}

type SearchSuggestions = {
	companies: { message: string; companies: [] }
	company_types: { message: string; company_types: [] }
	services: { message: string; services: [] }
}

interface Service {
	created: number
	description: string
	duration: string
	health_insurance: string
	discount: number
	is_coupon_allowed: boolean
	id_category: string
	is_discount_active: boolean
	discountedPrice: string | null
	id_company: string
	is_active: string
	id_employees: { _id: string; fname: string; lname: string }[]
	min_booking: string
	min_cancel: string
	name: string
	notify_sms: string
	price: number
	_id: string
}

interface SearchResultMeta {
	hasNextPage: boolean
	hasPrevPage: boolean
	limit: number
	nextPage: number | null
	page: number
	pagingCounter: number
	prevPage: number | null
	totalDocs: number
	totalPages: number
}

interface Faq {
	_id: string
	id_company: string
	question_de: string
	question_en: string
	answer_de: string
	answer_en: string
	created: number
}

interface AppointmentStat {
	abschluss: number
	bearbeitung: number
	buchung_termin: number
	canceled: number
	check_in: number
	schlusskontrolle: number
	totalAppointment: number
	versand_speicherung: number
}

type UsedCoupon = {
	is_redeemed: boolean
	_id: string
	code: string
	id_client: string
	points_cost: number
	discount_amount: number
	created_at: string
}

interface Appointment {
	appointmentNumber: number
	booking_as: string
	used_coupon: UsedCoupon | null
	company_name: string
	additonal_information: string
	is_discounted: boolean
	payment_mode: string
	from: number
	id_category: string
	id_client: User
	id_company: Company
	id_service: string
	relatedPerson: Relation
	results?: AppointmentResult
	questions: { [name: string]: { value: string; group: string } }
	service: Service
	service_name: string
	status: string
	to: number
	_id: string
}

type UserNote = {
	_id: string
	created: number
	createdBy: User
	id_appointment: {
		appointmentNumber: Number
		_id: string
	}
	id_client: string
	id_company: string
	note: string
}

type AppointmentResult = {
	Datum: {
		value: string
		group: string
	}
	Kontrolle_Infrastruktur_Material: {
		value: string
		group: string
	}
	Mitarbeiter: {
		value: string
		group: string
	}
	Nachsorge_Pflicht: {
		value: string
		group: string
	}
	Zeit: {
		value: string
		group: string
	}
}

type Category = {
	is_active: string
	_id: string
	label: string
}

type CompanyCategory = {
	color: string
	is_active: string
	_id: string
	category_name: string
	id_company: string
}

type VisitReasonForm = {
	category: string
	services: string
	id_employee?: string
	timeSlot: string
	appointmentDate: string
}

type AppointmentForm = Auth &
	VisitReasonForm & {
		insuranceNumber: string
		additonal_information: string
		streetNumber: string
		address: string
		city: string
		country: string
		relation: string
		pID: string
		zip: string
		gender: string
		acceptAgb: boolean
		relatedPerson: string
		sickness: string
		fever: string
		allergies: string
		medications: string
		appointmentDate: Date
	}

type Relation = {
	_id: string
	id_client: string
	gender: string
	fname: string
	lname: string
	insuranceNumber: string
	relation: string
	birthDate: number
	address: string
	city: string
	country: string
	zip: string
	streetNumber: string
	created: number
}

type AppointmentQuestion = {
	column_width: string
	created: number
	description: string
	group: string
	help_text: string
	id_company: string
	id_service: string
	input_type: string
	is_active: string
	is_required: string
	label: string
	options: any[]
	order_num: number
	service: Service
	type: string
	_id: string
}

type Article = {
	_id: string
	author: Author
	overviewText: string
	content: string
	dateCreated: string
	dateUpdated: string
	image: string
	title: string
}

type Author = {
	address: string
	address_no: string
	biography: string
	birthDate: string
	city: string
	companyId: string
	created: number
	departments: string[]
	email: string
	employee_id: string
	fname: string
	lname: string
	gender: string
	gln: string
	insuranceNumber: string
	is_active: string
	is_adminUser: string
	password: string
	phone: string
	roles: string[]
	services: string[]
	source: string
	userType: string
	zip: number
	_id: string
}

type Prescription = {
	addedBy: User
	appointmentId: string
	comments: string
	dateCreated: string
	dateUpdated: string
	duration: string
	name: string
	quantity: string
	_id: string
}

type Topic = {
	articleId: string
	content: string
	creatorId: User
	dateCreated: string
	dateUpdated: string
	title: string
	_id: string
}

type ArticleComment = {
	authorName: string
	content: string
	creatorId: string
	dateCreated: string
	dateUpdated: string
	parentCommentId?: string
	profile_url: string
	topicId: string
	_id: string
}

type ChildComment = ArticleComment & {
	childComments: {
		parentCommentId: string
		authorName: string
		content: string
		creatorId: string
		dateCreated: string
		dateUpdated: string
		profile_url: string
		topicId: string
		_id: string
	}[]
}

type TopicForm = {
	title: string
	content: string
	articleId?: string
}

type CommentForm = {
	content: string
	topicId: string
	parentCommentId?: string
}

interface UserDocument {
	totalCount: number
	files: UserFile[]
}
interface UserFile {
	appointmentId?: {
		appointmentNumber: number
		_id: string
	}
	companyId: {
		company_name: string
		_id: string
	}
	createdBy: {
		fname: string
		lname: string
		_id: string
	}
	fileName: string
	fileURL: string
	fileUploadType: string
	uploadSource: string
	uploadedAt: string
	userId: string
	_id: string
}

interface Review {
	_id: string
	stars: number
	review: string
	client_name: string | null
	id_client?: { _id: string; profile_url: string; fname: string; lname: string } | null
	id_company: { company_name: string; _id: string }
	created_date: string
}

type ReviewForm = {
	stars: number
	review: string
	id_company: string
}

type Participant = {
	participantId: string
	onModel: 'User' | 'clients'
}

type ExtraField = {
	profile_url: string
	_id: string
	fname: string
	lname: string
}

type LastMessage = {
	messageText: string
}

interface Chat {
	id: string
	participantOne: Participant
	participantTwo: Participant
	companyId: string
	companyName: string
	created: any
	updated: any
	lastMessage: LastMessage
	unreadMessages: Record<string, boolean>
}

interface ChatMessage {
	id: string
	chatId: string
	senderId: string | null
	senderModel: 'User' | 'clients'
	messageText: string
	createdTimestamp: any
}

interface Employee {
	gender: string
	departments: string[]
	services: string[]
	roles: string[]
	profile_url: string
	created: number
	_id: string
	fname: string
	lname: string
	employee_id: string
	phone: string
	email: string
	address_no: string
	address: string
	zip: number
	city: string
	biography: string
	userType: string
	is_active: string
	companyId: string
	is_adminUser: string
}

type ChatCompany = {
	companyId: string
	companyName: string
}

interface Coupon {
	_id: string
	code: string
	id_client: string
	discount_amount: number
	id_company: string
	points_cost: number
	is_redeemed: boolean
	created_at: string
}


interface Advertisement {
  title: string; 
  overview: string; 
  link: string; 
  backgroundImage?: string; 
  order?: number;
  status?: 'aktiv' | 'inaktiv'; 
  textColor: string; 
  dateCreated?: Date; 
  dateUpdated?: Date; 
}
