'use client'
import React from 'react'
import { FilterChecboxProps, FilterCheckbox } from './filter-checkbox'
type Item = FilterChecboxProps

interface Props {
	title: string
	items: Item[]
	defaultValue?: string[]
	selected?: Set<string>
	className?: string
	name?: string
}

export const CheckboxFiltersGroup: React.FC<Props> = ({
	title,
	items,
	className,
	selected,

	name,
}) => {
	return (
		<div className={className}>
			<p className='font-bold mb-3'>{title}</p>
			<div className='flex flex-col gap-4 max-h-96 pr-2 overflow-auto scrollbar'>
				{items.map((item, index) => (
					<FilterCheckbox
						key={index}
						text={item.text}
						value={item.value}
						endAdornment={item.endAdornment}
						checked={selected?.has(item.value)}
						name={name}
					/>
				))}
			</div>
		</div>
	)
}
