import { PopularCategory } from '@/types/popular.catogories'
import Link from 'next/link'

interface Props {
	className?: string
	popularCategory: PopularCategory[]
}

export const Carts: React.FC<Props> = ({ popularCategory, className }) => {
	return (
		<div
			className={`grid gap-4 
        grid-cols-2 
        sm:grid-cols-3 
        md:grid-cols-4 
        lg:grid-cols-5 
        ${className}`}
		>
			{popularCategory?.map(item => (
				<Link href={item.link} key={item.id}>
					<div
						className='flex flex-col gap-3 items-center justify-between 
              w-full h-full p-4 
              border border-gray-200 rounded-xl shadow-sm
              hover:shadow-md transition-shadow duration-200'
					>
						<img
							src={item.image}
							alt={item.name}
							className='w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 object-contain'
						/>
						<h3 className='text-sm sm:text-base md:text-lg font-medium text-gray-800 text-center'>
							{item.name}
						</h3>
					</div>
				</Link>
			))}
		</div>
	)
}
