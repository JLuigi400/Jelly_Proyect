/* modal.js - Muestra información ampliada del producto en un modal */
window.addEventListener('DOMContentLoaded', function() {
  // Evitar duplicados si el modal ya existe
  if (document.getElementById('product-modal')) return;

  // Modal elements
  const modal = document.createElement('div');
  modal.id = 'product-modal';
  modal.style.display = 'none';
  modal.style.position = 'fixed';
  modal.style.top = '0';
  modal.style.left = '0';
  modal.style.width = '100vw';
  modal.style.height = '100vh';
  modal.style.zIndex = '1000';
  modal.style.alignItems = 'center';
  modal.style.justifyContent = 'center';
  modal.style.background = 'rgba(0,0,0,0.5)';
  modal.innerHTML = `
    <div class="modal-content" style="position:relative; background:#fff; border-radius:12px; padding:2em; max-width:400px; width:90vw; z-index:2; box-shadow:0 8px 32px rgba(0,0,0,0.2); text-align:center;">
      <span class="modal-close" style="position:absolute; top:0.5em; right:1em; font-size:2em; color:#c44; cursor:pointer; z-index:3;">&times;</span>
      <img class="modal-img" src="" alt="Imagen del producto" style="width:100%; max-width:250px; border-radius:8px; margin-bottom:1em;">
      <h2 class="modal-title"></h2>
      <p class="modal-type"></p>
      <p class="modal-region"></p>
      <p class="modal-ingredients"><strong>Ingredientes:</strong> <span></span></p>
      <p class="modal-calories"><strong>Valor calórico:</strong> <span></span></p>
    </div>
  `;
  document.body.appendChild(modal);

  // Cerrar modal
  function closeModal() {
    modal.style.display = 'none';
  }
  modal.querySelector('.modal-close').onclick = closeModal;
  modal.onclick = function(e) {
    if (e.target === modal) closeModal();
  };

  // Mostrar modal con datos
  function showModal(product) {
    modal.querySelector('.modal-img').src = product.querySelector('img').src;
    modal.querySelector('.modal-img').alt = product.querySelector('img').alt;
    modal.querySelector('.modal-title').textContent = product.querySelector('h3').textContent;
    modal.querySelector('.modal-type').textContent = product.querySelector('p:nth-of-type(1)').textContent;
    modal.querySelector('.modal-region').textContent = product.querySelector('p:nth-of-type(2)').textContent;
    // Datos de ejemplo, puedes editar en HTML luego
    modal.querySelector('.modal-ingredients span').textContent = product.dataset.ingredients || 'Ejemplo: Agua, azúcar, grenetina, saborizante.';
    modal.querySelector('.modal-calories span').textContent = product.dataset.calories || 'Ejemplo: 120 kcal por porción.';
    modal.style.display = 'flex';
  }

  // Asignar evento a cada producto
  document.querySelectorAll('#catalog-list .product').forEach(product => {
    product.style.cursor = 'pointer';
    product.onclick = () => showModal(product);
  });
});
