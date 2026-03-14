document.addEventListener('DOMContentLoaded', function () {
	const grid = document.getElementById('galleryGrid')
	const prevBtn = document.getElementById('prevBtn')
	const nextBtn = document.getElementById('nextBtn')

	nextBtn.addEventListener('click', () => {
		const itemWidth = grid.querySelector('.gallery-item').offsetWidth + 20
		grid.scrollBy({ left: itemWidth, behavior: 'smooth' })
	})

	prevBtn.addEventListener('click', () => {
		const itemWidth = grid.querySelector('.gallery-item').offsetWidth + 20
		grid.scrollBy({ left: -itemWidth, behavior: 'smooth' })
	})
})