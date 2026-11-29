// Enlaces a secciones de la portada ("/#services", "/#contact"…).
// Next.js no vuelve a desplazar la página si la URL ya tiene ese mismo #ancla:
// al pulsar dos veces "Servicios" (o volver a pulsarlo tras bajar), no pasaba nada.
// Si ya estamos en la página de destino, el desplazamiento se hace a mano;
// desde otras páginas se deja la navegación normal de Next.js.
export function irASeccion(evento, href) {
  const [ruta, ancla] = href.split('#');
  if (!ancla || window.location.pathname !== (ruta || '/')) return;
  const destino = document.getElementById(ancla);
  if (!destino) return;
  evento.preventDefault();
  destino.scrollIntoView({ behavior: 'smooth', block: 'start' });
  if (window.location.hash !== `#${ancla}`) window.history.pushState(null, '', `#${ancla}`);
}
