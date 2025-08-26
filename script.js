const  permanente = document.querySelector('#permanente');
const  limparpermanente = document.querySelector('#limpar-permanente');
const  rascunho = document.querySelector('#rascunho');
const  limparrascunho = document.querySelector('#limpar-rascunho');
const contadorpermanente = document.querySelector('#contador-permanente');
const exportar = document.getElementById('exportar');

permanente.addEventListener('input', () => {
    localStorage.setItem('permanente', permanente.value);
    contadorpermanente.textContent = `${permanente.value.length} caracteres`;

});
rascunho.addEventListener('input', () => {sessionStorage.setItem('rascunho', rascunho.value);});

limparpermanente.addEventListener('click', () => {
    localStorage.removeItem('permanente');
    permanente.value = localStorage.getItem('permanente');
    contadorpermanente.textContent = `${permanente.value.length} caracteres`;
});

limparrascunho.addEventListener('click', () => {
    sessionStorage.removeItem('rascunho');
    rascunho.value = localStorage.getItem('rascunho');
});

exportar.addEventListener("click", () => {
    if (!anotacao.value.trim()) {
      alert("Não há conteúdo para exportar!");
      return;
    }
    const blob = new Blob([anotacao.value], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
  
    const a = document.createElement("a");
    a.href = url;
    a.download = "anotacao.txt";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  
    URL.revokeObjectURL(url);
  });