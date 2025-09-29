import popularCategory from '@/data/popular.categories.json'
import { Carts } from './carts'
interface Props {
	className?: string
}

export const ProductCart: React.FC<Props> = () => {
	return (
		<>
			<Carts popularCategory={popularCategory} />
		</>
	)
}
