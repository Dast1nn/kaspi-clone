'use client'
import React from 'react'
import { Input } from '../ui/input'
import { CheckboxFiltersGroup } from './checkbox-filters-group'
import { RangeSlider } from './range-slider'

interface Props {
	className?: string
}

export const Filters: React.FC<Props> = ({ className }) => {
	return (
		<div className={className}>
			<CheckboxFiltersGroup
				title='Бренды'
				name='brands'
				items={[
					{
						text: 'Apple',
						value: '1',
					},
					{
						text: 'ASUS',
						value: '2',
					},
					{
						text: 'Xiaomi',
						value: '3',
					},
					{
						text: 'HP',
						value: '4',
					},
				]}
			/>
			<CheckboxFiltersGroup
				title='Продавцы'
				className='mt-5'
				name='sizes'
				items={[
					{
						text: '_ALGA_',
						value: '20',
					},
					{
						text: '1kz',
						value: '30',
					},
					{
						text: '24itkz',
						value: '40',
					},
				]}
			/>
			<div className='mt-5 border-y border-y-neutral-100 py-6 pb-7'>
				<p className='font-bold mb-3'>Цены от и до:</p>
				<div className='flex gap-3 mb-5'>
					<Input type='number' placeholder='0' min={0} max={1000} />
					<Input type='number' placeholder='3000' min={100} max={3000} />
				</div>
				<RangeSlider min={0} max={3000} step={10} value={[0, 3000]} />
			</div>
		</div>
	)
}
