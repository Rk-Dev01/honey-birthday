const button = document.getElementById('startBtn');
const music = document.getElementById('bgMusic');

/* BOTÃO */

button.addEventListener('click', () => {

  /* TOCA MÚSICA */
  music.play();

  /* MOSTRA SEÇÕES */
  document.querySelectorAll('.hidden').forEach((el, index) => {

    setTimeout(() => {
      el.classList.add('show');
    }, index * 500);

  });

  /* ALTERA TEXTO */
  button.innerText = 'ENJOY YOUR DAY 💜';

  /* SCROLL SUAVE */
  setTimeout(() => {

    document.querySelector('.gallery').scrollIntoView({
      behavior: 'smooth'
    });

  }, 500);

});

/* CORAÇÕES FLUTUANDO */

function createHeart(){

  const heart = document.createElement('div');

  heart.innerHTML = '💜';

  heart.style.position = 'fixed';

  heart.style.left = Math.random() * 100 + 'vw';

  heart.style.top = '100vh';

  heart.style.fontSize =
  Math.random() * 20 + 20 + 'px';

  heart.style.opacity = 0.7;

  heart.style.zIndex = '999';

  heart.style.pointerEvents = 'none';

  heart.style.transition = 'all 6s linear';

  document.body.appendChild(heart);

  setTimeout(() => {

    heart.style.transform =
    `translateY(-120vh)
    rotate(${Math.random()*360}deg)`;

    heart.style.opacity = 0;

  },100);

  setTimeout(() => {
    heart.remove();
  },6000);

}

setInterval(createHeart,700);

/* EFEITO NAS FOTOS */

const cards = document.querySelectorAll('.card');

cards.forEach(card => {

  card.addEventListener('mousemove', (e) => {

    const rect = card.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    card.style.transform =
    `
    rotateX(${-(y - rect.height / 2) / 20}deg)
    rotateY(${(x - rect.width / 2) / 20}deg)
    scale(1.03)
    `;

  });

  card.addEventListener('mouseleave', () => {

    card.style.transform =
    `
    rotateX(0deg)
    rotateY(0deg)
    scale(1)
    `;

  });

});