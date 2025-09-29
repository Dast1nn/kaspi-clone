interface Props {
	className?: string
}

export const Banner: React.FC<Props> = ({ className }) => {
	return (
		<div className='w-full'>
			<img
				src='https://ks-static.cdn-kaspi.kz/shop/front/nuxt/stable/desktop-main-slider.1XfhdJH7.jpg'
				alt='Banner'
				width={1440}
				height={360}
				className='w-full mt-10 object-cover'
			/>
		</div>
	)
}
