function loadNavBar() {
  const count = document.getElementById('count');
  const cardView = document.getElementById('cardView');
  const navConfig = [
    {
      name: 'Pokemon',
      url: 'pages/pokemon.html',
      status: 'completed',
    },
    {
      name: 'Products',
      url: 'pages/products.html',
      status: 'completed',
    },
    {
      name: 'searchBarWithApi',
      url: 'pages/searchBarWithApi.html',
      status: 'completed',
    },
  ];

  let cardViewHtml = '';
  count.innerHTML = navConfig.filter((o) => o.status === 'completed').length;
  navConfig.forEach((o) => {
    cardViewHtml += `<div class="card">
       <div>Name : ${o.name}</div> 
       <div> Url : <a href='${o.url}'>Click here</a></div>
       <div> Status : <span class="${
         o.status === 'completed' ? 'completed' : 'noCompleted'
       }">${o.status}</span></div> 
    </div>`;
  });
  cardView.innerHTML = cardViewHtml;
}

loadNavBar();
