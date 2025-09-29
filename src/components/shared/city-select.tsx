'use client'
import React from 'react'
import { Button } from '../ui/button'
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from '../ui/dropdown-menu'

interface Props {
	className?: string
}

export const CitySelect: React.FC<Props> = () => {
	const cities = ['Алматы', 'Астана', 'Шымкент', 'Караганда']
	const [selectedCity, setSelectedCity] = React.useState(cities[0])
	return (
		<DropdownMenu>
			<DropdownMenuTrigger asChild>
				<Button variant='outline' className='min-w-[100px] justify-between'>
					{selectedCity}
				</Button>
			</DropdownMenuTrigger>
			<DropdownMenuContent>
				{cities.map(city => (
					<DropdownMenuItem key={city} onClick={() => setSelectedCity(city)}>
						{city}
					</DropdownMenuItem>
				))}
			</DropdownMenuContent>
		</DropdownMenu>
	)
}
