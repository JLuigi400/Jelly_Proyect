// filter.js - Filtrado en tiempo real para catálogo de gelatinas

document.addEventListener('DOMContentLoaded', function() {
  const typeFilter = document.getElementById('type-filter');
  const regionFilter = document.getElementById('region-filter');
  const products = document.querySelectorAll('#catalog-list .product');

  function filterProducts() {
    const typeValue = typeFilter.value;
    const regionValue = regionFilter.value;
    products.forEach(product => {
      const matchesType = (typeValue === 'all' || product.dataset.type === typeValue);
      const matchesRegion = (regionValue === 'all' || product.dataset.region === regionValue);
      if (matchesType && matchesRegion) {
        product.style.display = '';
      } else {
        product.style.display = 'none';
      }
    });
  }

  typeFilter.addEventListener('change', filterProducts);
  regionFilter.addEventListener('change', filterProducts);

  // Inicializa el filtrado al cargar la página
  filterProducts();
});
