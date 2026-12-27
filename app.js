const get = selector => document.querySelector(selector)
const modal = get('dialog')
const languages = document.querySelectorAll('button[lang]')
function show(title, description, link) {
  get('#heading').textContent = title
  get('dialog p').textContent = description
  const action = get('dialog a')
  action.hidden = !link
  if (link) {
    action.href = link.href
    action.textContent = link.textContent
  }
  modal.showModal()
}
modal.onclick = event => {
  if (event.target === modal && !modal.matches(':hover')) modal.close()
}
function render(lang) {
  const pt = lang === 'pt'
  const [first, second, intro] = collection[lang]
  document.documentElement.lang = pt ? 'pt-PT' : 'en'
  get('#label').textContent = pt ? 'Mundos de descoberta' : 'Worlds of discovery'
  document.title = 'Exploratorium — ' + get('#label').textContent
  get('h1').innerHTML = first + ' <em>' + second + '</em>'
  get('#intro').textContent = intro
  get('form button').ariaLabel = pt ? 'Fechar' : 'Close'
  get('#about').textContent = pt ? 'Sobre' : 'About'
  get('#about').onclick = () => show(pt ? 'Sobre o Exploratorium' : 'About Exploratorium', pt ?
    'Como nasce uma sociedade? Que vestígios deixa um mundo quando ninguém o observa? A curiosidade é o ponto de partida desta colecção de projectos independentes, desenvolvidos com assistência de inteligência artificial. Cada experiência convida a explorar sistemas complexos e a experimentar novas formas de interacção entre ciência, tecnologia e imaginação.' :
    'How does a society begin? What traces does a world leave when nobody is watching? Curiosity drives this collection of independent projects developed with AI assistance. Each experience invites you to explore complex systems and discover new ways for science, technology and imagination to interact.')
  languages.forEach(button => {
    const code = button.lang.slice(0,2)
    button.setAttribute('aria-pressed', code === lang)
    button.onclick = () => {
      try { localStorage.setItem('exploratorium.lang', code) } catch {}
      render(code)
    }
  })
  get('section').replaceChildren(...collection.worlds.map((world,i) => {
    const [category,motto,description] = world[lang]
    const card = document.createElement('article')
    card.style.setProperty('--accent',world.color)
    const verb = world.observer ? (pt?'Observar':'Observe') : (pt?'Explorar':'Explore')
    card.innerHTML = `<img src="${world.image}" alt=""><span aria-hidden="true">${String(i+1).padStart(2,'0')}</span>
      <small>${category}</small><h2>${world.name}</h2><p>${motto}</p>
      <div><a href="${world.url}" aria-label="${verb} ${world.name}">${verb}</a>
      <button aria-label="${pt?'Sobre':'About'} ${world.name}">i</button></div>`
    card.querySelector('button').onclick = () => show(world.name,description,card.querySelector('a'))
    return card
  }))
}
let language = navigator.language.startsWith('pt') ? 'pt' : 'en'
try { language = localStorage.getItem('exploratorium.lang') || language } catch {}
render(language === 'pt' ? 'pt' : 'en')
