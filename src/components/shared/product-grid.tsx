import { ProductGridProps } from '@/types/product.grid.types'
import Link from 'next/link'

interface Props {
	products: ProductGridProps[]
	className?: string
}

export const ProductGrid: React.FC<Props> = ({ products, className }) => {
	return (
		<div
			className={`grid gap-4 
        grid-cols-2 
        sm:grid-cols-2 
        md:grid-cols-3 
        lg:grid-cols-4 
        ${className}`}
		>
			{products.map(item => (
				<div
					key={item.id}
					className='border rounded-lg shadow-sm bg-white p-3 flex flex-col hover:shadow-md transition'
				>
					<div className='flex gap-2 mb-2'>
						<span className='bg-[#f14635] text-white text-[10px] sm:text-xs font-bold px-2 py-0.5 rounded'>
							0•0•24
						</span>
						<span className='bg-[#58a000] text-white text-[10px] sm:text-xs font-bold px-2 py-0.5 rounded'>
							3% Б
						</span>
					</div>
					<div className='flex justify-center py-4'>
						<img
							src={item.image}
							alt={item.name}
							className='object-contain w-24 h-24 sm:w-32 sm:h-32'
						/>
					</div>
					<Link
						href={`/product/${item.id}`}
						className='text-blue-600 text-xs sm:text-sm font-medium hover:underline mb-2 line-clamp-2'
					>
						{item.name}
					</Link>

					<div className='text-red-500 text-xs mb-3 border-b pb-3'>
						★★★★★ <span className='text-gray-500'>(680 отзывов)</span>
					</div>

					<div className='flex flex-col sm:flex-row sm:justify-between gap-3 mt-auto'>
						<div>
							<div className='text-xs text-gray-500'>Цена</div>
							<div className='text-base sm:text-lg font-bold'>
								{item.price} ₸
							</div>
						</div>
						<div>
							<div className='text-xs text-gray-500'>В рассрочку</div>
							<div className='flex items-center space-x-1'>
								<span className='bg-yellow-300 px-2 py-0.5 rounded font-semibold text-xs sm:text-sm'>
									{item.installmentPlan} ₸
								</span>
								<span className='text-gray-600 text-xs sm:text-sm'>x3</span>
							</div>
						</div>
					</div>
				</div>
			))}
		</div>
	)
}
