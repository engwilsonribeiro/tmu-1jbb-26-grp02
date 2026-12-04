const searchInput = document.getElementById('searchInput');
const categoryButtons = document.querySelectorAll('.category');
const courseCards = document.querySelectorAll('.course-card');
const showAllButton = document.getElementById('showAll');
const noResults = document.getElementById('noResults');
const nav = document.querySelector('.navigation');
const menuToggle = document.querySelector('.menu-toggle');

let selectedCategory = 'Todas';
let expanded = false;

// FILTRAR CURSOS
function filterCourses() {
  const searchTerm = searchInput.value
    .trim()
    .toLocaleLowerCase('pt-BR');

  let visibleCount = 0;

  courseCards.forEach((card) => {
    const category = card.dataset.category;
    const title = card.dataset.title.toLocaleLowerCase('pt-BR');

    const matchesCategory =
      selectedCategory === 'Todas' ||
      category === selectedCategory;

    const matchesSearch =
      title.includes(searchTerm) ||
      category.toLocaleLowerCase('pt-BR').includes(searchTerm);

    const isExtra = card.classList.contains('extra');

    const shouldShow =
      matchesCategory &&
      matchesSearch &&
      (
        !isExtra ||
        expanded ||
        selectedCategory !== 'Todas' ||
        searchTerm.length > 0
      );

    card.style.display = shouldShow ? 'block' : 'none';

    if (shouldShow) {
      visibleCount++;
    }
  });

  // MOSTRAR OU ESCONDER MENSAGEM
  noResults.style.display = visibleCount ? 'none' : 'block';
}

// FILTRO POR CATEGORIA
categoryButtons.forEach((button) => {
  button.addEventListener('click', () => {

    categoryButtons.forEach((item) => {
      item.classList.remove('active');
    });

    button.classList.add('active');

    selectedCategory = button.dataset.category;

    filterCourses();
  });
});

// PESQUISA
searchInput.addEventListener('input', filterCourses);

// BOTÃO VER TODOS
showAllButton.addEventListener('click', () => {
  expanded = !expanded;

  showAllButton.textContent = expanded
    ? 'Mostrar menos'
    : 'Ver todos';

  filterCourses();
});

// MENU MOBILE
if (menuToggle && nav) {
  menuToggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Abrir menu');
    });
  });
}

// INICIALIZAÇÃO
filterCourses();
