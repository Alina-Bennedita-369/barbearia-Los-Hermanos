const links = document.querySelectorAll('.nav a');
const sections = document.querySelectorAll('.section');

links.forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();

    // remove active do menu
    links.forEach(l => l.classList.remove('active'));
    link.classList.add('active');

    const target = link.getAttribute('href').replace('#', '');

    // troca de seção
    sections.forEach(sec => {
      sec.classList.remove('active-section');
      sec.classList.add('hidden');

      if (sec.id === target) {
        sec.classList.remove('hidden');

        setTimeout(() => {
          sec.classList.add('active-section');
        }, 10);
      }
    });
  });
});