const imgAntiga = document.getElementById('Imagem-antiga');

const imagemPre = 'src/images/imagemPre.jpg';
const imagemPos = 'src/images/imagemPos.jpg';

imgAntiga.addEventListener('click', () => {
  if (imgAntiga.dataset.state === 'pre') {
    imgAntiga.src = imagemPos;
    imgAntiga.dataset.state = 'pos';
  } else {
    imgAntiga.src = imagemPre;
    imgAntiga.dataset.state = 'pre';
  }
});