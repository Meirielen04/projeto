function togglemode () {
  const html = document.documentElement  
  html.classList.toggle('light')

// pegar a tag img
const img = document.querySelector('#profile img')

// substituir a imagem
  if (html.classList.contains('light')) {
// Se tiver light mode, adicionar a imagem light
    img.setAttribute('src', './assets/assets/Avatar-light.png')
    } else {
// Se tiver sem light mode, adicionar a imagem normal
    img.setAttribute('src', './assets/assets/Avatar.png')
   } 
}