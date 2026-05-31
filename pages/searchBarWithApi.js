console.log('test');
const APIURL = 'https://rickandmortyapi.com/api/character/';
const searchPokemon = document.getElementById('searchPokemon');
const detailDiv = document.getElementById('searchPokemondetailDiv');
const debunceing = (fn, delay) => {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      console.log('test', args);
      fn.apply(this, args);
    }, delay);
  };
};

const getSearchData = async (searchInput) => {
  const feachPokemonData = await fetch(`${APIURL}?name=${searchInput}`);
  const responseData = await feachPokemonData.json();
  console.log('test', responseData.results);
  let htmlData = '';
  for (let data of responseData.results) {
    htmlData += `<div >
    <div><img src='${data.image}' loading="lazy" /></div>
    <div>status :- ${data.status}</div>
    <div>species:- ${data.species}</div>
    <div>gender :- ${data.gender}</div>
    <div>id :- ${data.id}</div>
   </div>`;
  }

  detailDiv.innerHTML = htmlData;
};

const SearchDebuncing = debunceing(getSearchData, 500);

const searchInput = async (e) => {
  console.log('test', e.target.value);

  SearchDebuncing(e.target.value);
};

searchPokemon.addEventListener('input', searchInput);
