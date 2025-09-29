'use client'
import { cn } from '@/lib/utils'
import { Category } from '@/types/category.types'
import { ChevronRight, Menu } from 'lucide-react'
import Link from 'next/link'
import React from 'react'
import {
	NavigationMenu,
	NavigationMenuContent,
	NavigationMenuItem,
	NavigationMenuLink,
	NavigationMenuList,
	NavigationMenuTrigger,
} from '../ui/navigation-menu'
import { Container } from './container'

interface Props {
	className?: string
	categories: Category[]
}

export const MultiLevelMenu: React.FC<Props> = ({ categories, className }) => {
	const [mobileOpen, setMobileOpen] = React.useState(false)

	return (
		<Container className='mt-6'>
			<div className='hidden md:block'>
				<NavigationMenu
					className={cn('bg-white shadow-md px-4 rounded-lg', className)}
					viewport={false}
				>
					<NavigationMenuList className='flex space-x-1'>
						{categories.map(cat => (
							<NavigationMenuItem key={cat.id}>
								{cat.children && cat.children.length > 0 ? (
									<>
										<NavigationMenuTrigger
											className={cn(
												'bg-transparent hover:bg-blue-50 text-gray-700 hover:text-red-600',
												'font-medium px-4 py-2 rounded-md transition-colors duration-200',
												'data-[state=open]:bg-red-50 data-[state=open]:text-red-600'
											)}
										>
											{cat.name}
										</NavigationMenuTrigger>
										<NavigationMenuContent className='bg-white shadow-xl border border-gray-200 rounded-lg overflow-hidden'>
											<div className='w-[350px] max-h-[400px] overflow-y-auto scrollbar-thin scrollbar-thumb-gray-300'>
												<div className='p-4'>
													{cat.children.map(sub => (
														<div key={sub.id} className='mb-3 last:mb-0'>
															{sub.children && sub.children.length > 0 ? (
																<div>
																	<div className='flex items-center justify-between px-3 py-2 bg-gray-50 rounded-md mb-2'>
																		<span className='font-semibold text-gray-800 text-sm'>
																			{sub.name}
																		</span>
																		<ChevronRight className='w-4 h-4 text-gray-400' />
																	</div>
																	<div className='ml-3 space-y-1'>
																		{sub.children.map(leaf => (
																			<Link
																				key={leaf.id}
																				href={`/catalog/${leaf.id}`}
																				className={cn(
																					'block px-3 py-2 text-sm text-gray-600 hover:text-red-600',
																					'hover:bg-blue-50 rounded-md transition-colors duration-200'
																				)}
																			>
																				• {leaf.name}
																			</Link>
																		))}
																	</div>
																</div>
															) : (
																<Link
																	href={`/catalog/${sub.id}`}
																	className={cn(
																		'block px-3 py-2 text-gray-700 hover:text-red-600',
																		'hover:bg-blue-50 rounded-md transition-colors duration-200',
																		'font-medium'
																	)}
																>
																	{sub.name}
																</Link>
															)}
														</div>
													))}
												</div>
											</div>
										</NavigationMenuContent>
									</>
								) : (
									<NavigationMenuLink asChild>
										<Link
											href={`/catalog/${cat.id}`}
											className={cn(
												'px-4 py-2 font-medium text-gray-700 hover:text-red-600',
												'hover:bg-blue-50 rounded-md transition-colors duration-200',
												'inline-flex items-center'
											)}
										>
											{cat.name}
										</Link>
									</NavigationMenuLink>
								)}
							</NavigationMenuItem>
						))}
					</NavigationMenuList>
				</NavigationMenu>
			</div>
			<div className='md:hidden'>
				<button
					className='flex items-center gap-2 px-4 py-2 border rounded-md w-full justify-between'
					onClick={() => setMobileOpen(!mobileOpen)}
				>
					<span className='font-medium text-gray-700'>Категории</span>
					<Menu className='w-5 h-5 text-gray-600' />
				</button>

				{mobileOpen && (
					<div className='mt-3 bg-white border rounded-lg shadow-md p-3 space-y-2'>
						{categories.map(cat => (
							<div key={cat.id}>
								<Link
									href={`/catalog/${cat.id}`}
									className='block px-3 py-2 text-gray-700 font-medium hover:bg-blue-50 rounded-md'
								>
									{cat.name}
								</Link>
							</div>
						))}
					</div>
				)}
			</div>
		</Container>
	)
}
