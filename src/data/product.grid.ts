const products = [
	{
		id: '1',
		name: 'NB F80 черный',
		image:
			'https://resources.cdn-kaspi.kz/img/m/p/h37/hf5/81272594268190.png?format=preview-large',
		price: 7968,
	},
	{
		id: '2',
		name: 'Wireless Mouse черный',
		image:
			'https://resources.cdn-kaspi.kz/img/m/p/h35/h81/79480589418526.jpg?format=preview-large',
		price: 748,
	},
].map(item => ({
	...item,
	installmentPlan: Math.round(item.price / 3),
}))
export default products
