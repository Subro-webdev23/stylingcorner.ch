import { InputHTMLAttributes } from 'react'
import { FieldErrors, FieldValues, UseFormRegister } from 'react-hook-form'

import clsx from 'clsx'

interface CheckboxProps extends InputHTMLAttributes<HTMLInputElement> {
	labelText?: string
	name: string
	index?: string
	placeholder?: string
	register?: UseFormRegister<any>
	error?: FieldErrors<FieldValues>
	type?: string
	className?: string
}

export const Checkbox = ({
	labelText,
	name,
	index,
	placeholder,
	onChange,
	value,
	checked,
	register,
	error,
	className,
	...props
}: CheckboxProps) => {
	const errorText = error?.[name]?.message as string

	return (
		<div className="flex items-center gap-x-1">
			<input
				{...props}
				id={index}
				onChange={onChange}
				checked={checked}
				value={value}
				type="checkbox"
				className={clsx(
					'p-2 appearance-none text-main focus:outline-none focus:ring-transparent border-[#D3E3F1] text-[#5964D3] text-base',
					className
				)}
			/>
			<label htmlFor={name} className="flex text-base font-medium text-[#7F9AB2] justify-right">
				{labelText}
			</label>
			{errorText && <p className="text-xs text-red-500 mt-1">{errorText}</p>}
		</div>
	)
}
