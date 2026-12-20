const names = ['High fade', 'Classic side part', 'Fade & beard', 'Textured waves', 'Leo Rivera', 'Sam Park']
const viewer = document.querySelector('#photoModal')
names.forEach((name, index) => {
  const button = document.createElement('button')
  const image = new Image()
  image.src = 'style' + index + '.webp'
  image.alt = ''
  button.className = 'tile'
  button.setAttribute('aria-label', 'View ' + name)
  button.append(image)
  if (index < 4) button.append(name)
  button.onclick = () => {
    document.querySelector('#photoName').textContent = name
    const photo = document.querySelector('#view')
    photo.src = image.src
    photo.alt = name
    viewer.showModal()
  }
  document.querySelector(index < 4 ? '#grid' : '#portrait'+index).append(button)
})
const toggle = document.querySelector('.toggle')
const links = document.querySelector('#links')
function menu(open) {
  links.classList.toggle('open', open)
  toggle.setAttribute('aria-expanded', String(open))
}
toggle.onclick = () => menu(!links.classList.contains('open'))
document.addEventListener('click', event => {
  if (!toggle.contains(event.target)) menu(false)
})
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && links.classList.contains('open')) {
    menu(false)
    toggle.focus()
  }
})
