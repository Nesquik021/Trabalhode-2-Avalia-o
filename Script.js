const ninja = document.querySelector('.ninja');
const vilao = document.querySelector('.vilao');
const gameover = document.querySelector('.gameover');
const shuriken = document.querySelector('.shuriken');
const contador = document.querySelector('#contador');

const menu = document.querySelector('#menu');
const btnIniciar = document.querySelector('#btnIniciar');

const reiniciar = document.querySelector('#reiniciar');
const btnReiniciar = document.querySelector('#btnReiniciar');
const tempoElemento = document.querySelector('#tempo');

let tempoRestante = 80;
let timer;

let pontos = 0;
let jogoEncerrado = false;
let jogoIniciado = false;


vilao.style.animationPlayState = 'paused';
shuriken.style.animationPlayState = 'paused';


function iniciarJogo(){

   jogoIniciado = true;

   menu.style.display = 'none';

   vilao.style.animationPlayState = 'running';
   shuriken.style.animationPlayState = 'running';

}

function iniciarTimer(){

   timer = setInterval(() => {

      if(jogoEncerrado || !jogoIniciado) return;

      tempoRestante--;

      tempoElemento.textContent = tempoRestante;

      if(tempoRestante <= 0){

         clearInterval(timer);
         fimDeJogo();

      }

   }, 1000);

}

function iniciarJogo(){

   jogoIniciado = true;

   menu.style.display = 'none';

   vilao.style.animationPlayState = 'running';
   shuriken.style.animationPlayState = 'running';

   iniciarTimer();

}


const pular = () => {

   if(
      ninja.classList.contains('pulo') ||
      jogoEncerrado ||
      !jogoIniciado
   ) return;

   ninja.classList.add('pulo');

   setTimeout(() => {
      ninja.classList.remove('pulo');
   }, 800);

};


function fimDeJogo(){

   if(jogoEncerrado) return;

   jogoEncerrado = true;

   vilao.style.animation = 'none';
   vilao.style.left = vilao.offsetLeft + 'px';

   shuriken.style.animation = 'none';
   shuriken.style.left = shuriken.offsetLeft + 'px';

   gameover.style.visibility = 'visible';

   reiniciar.style.display = 'flex';

}


setInterval(() => {

   if(jogoEncerrado || !jogoIniciado) return;

   const posVilao = vilao.offsetLeft;

   const posNinja =
      parseInt(
         window.getComputedStyle(ninja).bottom
      );

   if(
      posVilao > 50 &&
      posVilao < 140 &&
      posNinja < 70
   ){
      fimDeJogo();
   }

},10);


setInterval(() => {

   if(jogoEncerrado || !jogoIniciado) return;

   const ninjaRect = ninja.getBoundingClientRect();
   const shurikenRect = shuriken.getBoundingClientRect();

   const coletou =
      ninjaRect.left < shurikenRect.right &&
      ninjaRect.right > shurikenRect.left &&
      ninjaRect.top < shurikenRect.bottom &&
      ninjaRect.bottom > shurikenRect.top;

if(
   coletou &&
   shuriken.style.visibility !== 'hidden'
){

   pontos++;
   contador.textContent = pontos;

   tempoRestante = 80;
   tempoElemento.textContent = tempoRestante;

   shuriken.style.visibility = 'hidden';

   setTimeout(() => {

      if(!jogoEncerrado){
         shuriken.style.visibility = 'visible';
      }

   },3000);

}

},10);


document.addEventListener('keydown',(e)=>{

   if(e.code === 'Space'){
      pular();
   }

});

document.addEventListener('click', pular);


btnIniciar.addEventListener('click', iniciarJogo);

btnReiniciar.addEventListener('click', () => {
   location.reload();
});