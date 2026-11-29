//https://sujeitoprogramador.com/rn-api/?api=posts

let listElement = document.querySelector('#app');

let posts = [];

function nutriApp() {
// console.log('Funcionando NutriApp');

fetch("https://sujeitoprogramador.com/rn-api/?api=posts")
.then((response) => response.json())
.then((posts) =>{
  // posts = json;
  // console.log(posts);

  listElement.innerHTML = posts.map((item) =>
    `
    <li class="post-card">
      <strong>${item.titulo}</strong>
      <img src="${item.capa}" alt="${item.titulo}"/>
      <p>${item.subtitulo}</p>
      <span class="categoria">${item.categoria}</span>
    </li>
    
    `).join('');
  })


.catch(()=>{
  console.log('Algo deu errado')
})
}

nutriApp();