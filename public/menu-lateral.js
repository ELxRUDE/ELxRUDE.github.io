   function iniciarMenuLateral() {
     const html = document.documentElement;
     // Solo actúa en páginas que tienen el panel del menú lateral
     if (!document.querySelector('.sidebar-pane')) return;

     const boton = document.createElement('button');
     boton.className = 'boton-menu-lateral';
     boton.type = 'button';
     boton.setAttribute('aria-label', 'Abrir o cerrar el menú de guías');
     boton.setAttribute('aria-expanded', 'false');
     boton.textContent = '☰ Menú';
     document.body.appendChild(boton);

     function cambiar(abrir) {
       html.toggleAttribute('data-menu-abierto', abrir);
       boton.setAttribute('aria-expanded', String(abrir));
     }

     // Clic en el botón: abre o cierra
     boton.addEventListener('click', () => {
       cambiar(!html.hasAttribute('data-menu-abierto'));
     });

     // Tecla Escape: cierra
     document.addEventListener('keydown', (e) => {
       if (e.key === 'Escape') cambiar(false);
     });

     // Clic fuera del menú: cierra
     document.addEventListener('click', (e) => {
       if (!html.hasAttribute('data-menu-abierto')) return;
       const dentro =
         e.target.closest('.sidebar-pane') || e.target.closest('.boton-menu-lateral');
       if (!dentro) cambiar(false);
     });
   }

   if (document.readyState === 'loading') {
     document.addEventListener('DOMContentLoaded', iniciarMenuLateral);
   } else {
     iniciarMenuLateral();
   }