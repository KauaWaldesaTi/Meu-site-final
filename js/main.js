function showModal(name) {
  document.getElementById('modal-text').innerText = 'Detalhes do jogador: ' + name;
  document.getElementById('modal').style.display = 'flex';
}
function closeModal() {
  document.getElementById('modal').style.display = 'none';
}