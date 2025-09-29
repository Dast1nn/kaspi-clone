import { Container } from '@/components/shared/container'
import { Filters } from '@/components/shared/filters'
import { ProductGrid } from '@/components/shared/product-grid'
import products from '@/data/product.grid'
import { Suspense } from 'react'

export default function Home() {
	return (
		<Container className='mt-6 md:mt-10 pb-14'>
			<div className='flex flex-col md:flex-row gap-6 md:gap-10 lg:gap-[80px]'>
				<div className='w-full md:w-[250px]'>
					<Suspense>
						<Filters />
					</Suspense>
				</div>
				<div className='flex-1'>
					<ProductGrid products={products} />
				</div>
			</div>
		</Container>
	)
}
