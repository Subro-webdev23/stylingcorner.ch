import { Link } from 'react-router-dom'

import clsx from 'clsx'

type CustomLinkProps = {
	href: string
	text?: string
	children?: React.ReactNode
	className?: string
}

export const CustomLink: React.FC<CustomLinkProps> = ({ href, text, children, className }) => {
	return (
		<Link to={href} className={clsx(' hover:text-main hover:underline', className)}>
			{text}
			{children}
		</Link>
	)
}
