import { cn } from '@/lib/utils'
import Image from 'next/image'
import Link from 'next/link'
import { CartButton } from './cart-button'
import { CitySelect } from './city-select'
import { Container } from './container'
import { SearchInput } from './search-input'

interface Props {
	className?: string
}

export const Header: React.FC<Props> = ({ className }) => {
	return (
		<header className={cn('border border-b', className)}>
			<Container className='flex items-center justify-between py-4 md:py-8 '>
				<Link href='/'>
					<div className='flex items-center gap-4'>
						<Image
							src='https://ks-static.cdn-kaspi.kz/shop/front/nuxt/stable/ks-logo.hBtcDcc1.svg'
							alt='logo'
							width={120}
							height={30}
							className='w-[100px] md:w-[141px]'
						></Image>
					</div>
				</Link>
				<div className='hidden md:flex flex-1 mx-10'>
					<SearchInput />
				</div>
				<div className='flex items-center gap-3'>
					<div className='hidden md:block'>
						<CitySelect />
					</div>
					<div>
						<CartButton />
					</div>
				</div>
			</Container>
			<div className='px-4 pb-3 md:hidden'>
				<SearchInput />
			</div>
		</header>
	)
}
