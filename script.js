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

const burger = document.getElementById('burger')
const nav = document.querySelector('.nav')

burger.addEventListener('click', () => {
	burger.classList.toggle('active')
	nav.classList.toggle('active')
})