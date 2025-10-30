import clsx from 'clsx'

interface CategoryCardProps {
	image: string
	title: string
	className?: string
	onClick?: () => void
}

export const CategoryCard = ({ image, title, className, onClick }: CategoryCardProps) => {
	return (
		<div
			style={{ boxShadow: '0px 4px 24px 0px #61BC5F4D' }}
			onClick={onClick}
			className={clsx(
				'rounded-xl cursor-pointer overflow-hidden relative border border-[#CFD8DC]',
				className
			)}>
			<img src={image} alt={title} className="object-cover w-full h-full object-center" />
			<div className="absolute bottom-0 inset-x-0 bg-primary/40 max-md:py-1.5 max-md:px-[9px] md:p-6 flex items-center justify-center">
				<h5 className="font-bold md:text-lg text-white text-center">{title}</h5>
			</div>
		</div>
	)
}
