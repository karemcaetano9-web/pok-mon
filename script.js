const campoBusca = document.getElementById("campoBusca")
 const btnBuscar=document.getElementById("btnBuscar")
 const resultado=document.getElementById("resultado")
 const msgErro=document.getElementById("msgErro")

 async function buscarpokemon() {
    const nome = campoBusca.ariaValueMax.toLowerCase().trim();
 }
 if (nome ===''){
    alert("Digite o nome do pokémon!");
    return;
 }
 try {
    //faz a requisição para o pekéAPI
const resposta = await fetch(`https://pokeapi.co/api/v2/pokemon/${nome}`);
//se o pokémon não existe, lança um erro
if (!resposta.ok) throw  new Error ("Não encontrado");
//converte a resposta para JSON
const dados = await resposta.json();
 

 
 //preenche os campos com os dados do html
document.getElementById('pokeNome').textContent= dados.name;
document.getElementById('pokeID').textContent= dados.Id;
document.getElementById('pokAltura').textContent= dados.height;
document.getElementById('pokePeso').textContent= dados.weight;
document.getElementById('pokeTipo').textContent= dados.types (0). type.name;
ocument.getElementById('pokeImg').src = dados.sprites.front_default;

//Mostra o card e esconde o erro 
resultado.classList.remove('escondido');
msgErro.classList.remove.add('esondido');

}catch (erro){
    //esconde o card e mostra o erro
    resultado.classList.add('escondido');
    msgErro.classList.remove('esondido');

}


//Disparar a buscar ao clicar no botão
btnBuscar.addEventListener('click', buscarpokemon);

//Disparar a buscar ao pressionar Enter no campo
campoBusca.addEventListener('keypress', (e) => {
if (e.key === 'Enter') buscarpokemon();

}); 
