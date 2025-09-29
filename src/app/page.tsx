import { Container } from '@/components/shared/container'
import { ProductCart } from '@/components/shared/product-cart'
export default function Home() {
	return (
		<>
			<Container className='mt-10 mb-10'>
				<ProductCart />
			</Container>
		</>
	)
}
