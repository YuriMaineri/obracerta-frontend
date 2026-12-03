/** Até esta largura a ficha fica abaixo da lista (o mesmo valor dos @media de 900px nos estilos). */
export const STACKED_LAYOUT_QUERY = '(max-width: 900px)';

type View = Pick<Window, 'matchMedia' | 'requestAnimationFrame'>;

/** Lista e ficha empilhadas numa coluna só (celular e tablet em pé): quem rola é a página. */
export function isStackedLayout(view: View = window): boolean {
  return view.matchMedia(STACKED_LAYOUT_QUERY).matches;
}

/**
 * No celular a ficha fica abaixo da lista: ao escolher um item, rola até ela. Espera o próximo quadro para a ficha
 * já estar com o conteúdo novo. Na tela larga não faz nada.
 */
export function revealOnPhone(panel: HTMLElement | undefined, view: View = window): void {
  if (!panel || !isStackedLayout(view)) return;
  view.requestAnimationFrame(() => panel.scrollIntoView({ behavior: 'smooth', block: 'start' }));
}
