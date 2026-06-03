fetch('articles.json').then(r=>r.json()).then(data=>{
const formulas=['∫x²dx=x³/3+C','d/dx(sin x)=cos x','∇·F','Taylor Series','∂u/∂t'];
document.getElementById('formula').innerText=formulas[Math.floor(Math.random()*formulas.length)];
document.getElementById('hero').innerText=data[Math.floor(Math.random()*data.length)].title;
render(data.slice(0,12));
document.getElementById('search').oninput=e=>{
let q=e.target.value.toLowerCase();
render(data.filter(a=>a.title.toLowerCase().includes(q)||a.category.toLowerCase().includes(q)).slice(0,30));
};
function render(arr){document.getElementById('articles').innerHTML=arr.map(a=>`<div class="col-md-6 mb-3"><div class="card"><div class="card-body"><h5>${a.title}</h5><p>${a.summary}</p><a href='article.html?id=${a.id}'>Read</a></div></div></div>`).join('')}
});
