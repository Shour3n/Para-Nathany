// Função para mostrar a tela correta
function mostrar(id){
  document.querySelectorAll('.container').forEach(c => c.classList.remove('active'));
  document.getElementById(id).classList.add('active');

  // Botão que foge do mouse
  const btn = document.getElementById('btn-aleatorio');
  if(btn && !btn.dataset.added){
    btn.addEventListener('mouseenter', posicaoAleatoria);
    btn.addEventListener('click', e => { e.preventDefault(); posicaoAleatoria(); });
    btn.dataset.added = true;
  }
}

// Mover botão para posição aleatória
function posicaoAleatoria(){
  const btn = document.getElementById('btn-aleatorio');
  const cont = document.getElementById('tela2');
  btn.style.position = 'absolute';
  btn.style.left = Math.random() * (cont.clientWidth - btn.offsetWidth) + 'px';
  btn.style.top = Math.random() * (cont.clientHeight - btn.offsetHeight) + 'px';
}

// Criar rosas animadas
function criarRosa(){
  const rosa = document.createElement("div");
  rosa.classList.add("rosa");
  rosa.innerHTML = "🌹";
  rosa.style.left = Math.random() * 100 + "vw";
  rosa.style.animationDuration = (4 + Math.random() * 3) + "s";
  document.getElementById("rosas").appendChild(rosa);
  setTimeout(() => rosa.remove(), 7000);
}

setInterval(criarRosa, 500);

// tempo inicial: 365 dias, 23 horas, 39 minutos, 1 segundo
let tempoTotal = (365 * 24 * 60 * 60) + (23 * 60 * 60) + (39 * 60) + 1;

// função pra deixar sempre com 2 dígitos
function formatar(n) {
    return n.toString().padStart(2, '0');
}

function atualizarContador() {
    let dias = Math.floor(tempoTotal / (60 * 60 * 24));
    let resto = tempoTotal % (60 * 60 * 24);

    let horas = Math.floor(resto / (60 * 60));
    resto %= (60 * 60);

    let minutos = Math.floor(resto / 60);
    let segundos = resto % 60;

    document.getElementById("counter").innerText =
    `${dias} dias:${formatar(horas)} horas:${formatar(minutos)} min:${formatar(segundos)} sec`;

    // agora vai AUMENTANDO
    tempoTotal++;
}

// atualiza a cada segundo
setInterval(atualizarContador, 1000);
atualizarContador();