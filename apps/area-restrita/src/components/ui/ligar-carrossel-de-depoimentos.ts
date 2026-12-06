/**
 * ligarCarrosselDeDepoimentos: liga as setas do carrossel de depoimentos (classes .ds-carrossel-depoimentos do
 * theme.css). Para páginas de HTML puro; o componente CarrosselDeDepoimentos (React) usa a mesma função.
 * Cada seta anda um card (rolagem suave; na hora com "menos movimento") e fica desabilitada no começo ou no fim.
 * Recebe a raiz onde procurar (padrão: o documento) ou o próprio carrossel; devolve a função que desliga.
 */
export function ligarCarrosselDeDepoimentos(raiz: ParentNode | HTMLElement = document): () => void {
  const desligar: (() => void)[] = [];
  const alvos =
    raiz instanceof HTMLElement && raiz.matches(".ds-carrossel-depoimentos")
      ? [raiz]
      : Array.from(raiz.querySelectorAll<HTMLElement>(".ds-carrossel-depoimentos"));
  for (const carrossel of alvos) {
    if (carrossel.dataset.ligado === "sim") continue;
    const trilha = carrossel.querySelector<HTMLElement>(".ds-carrossel-depoimentos__trilha");
    const anterior = carrossel.querySelector<HTMLButtonElement>('[data-carrossel="anterior"]');
    const proximo = carrossel.querySelector<HTMLButtonElement>('[data-carrossel="proximo"]');
    if (!trilha || !anterior || !proximo) continue;
    carrossel.dataset.ligado = "sim";
    // Um passo = a distância entre o começo de um card e o do seguinte (a largura do card mais o espaço entre eles).
    const passo = () => {
      const itens = trilha.querySelectorAll<HTMLElement>(".ds-carrossel-depoimentos__item");
      return itens.length > 1 ? itens[1].offsetLeft - itens[0].offsetLeft : trilha.clientWidth;
    };
    const atualizar = () => {
      const max = trilha.scrollWidth - trilha.clientWidth;
      anterior.disabled = trilha.scrollLeft <= 2;
      proximo.disabled = trilha.scrollLeft >= max - 2;
    };
    const andar = (sentido: number) => {
      const reduzir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      trilha.scrollBy({ left: sentido * passo(), behavior: reduzir ? "auto" : "smooth" });
    };
    const voltar = () => andar(-1);
    const avancar = () => andar(1);
    let quadro = 0;
    const pedir = () => { cancelAnimationFrame(quadro); quadro = requestAnimationFrame(atualizar); };
    anterior.addEventListener("click", voltar);
    proximo.addEventListener("click", avancar);
    trilha.addEventListener("scroll", pedir, { passive: true });
    window.addEventListener("resize", pedir);
    atualizar();
    desligar.push(() => {
      cancelAnimationFrame(quadro);
      anterior.removeEventListener("click", voltar);
      proximo.removeEventListener("click", avancar);
      trilha.removeEventListener("scroll", pedir);
      window.removeEventListener("resize", pedir);
      delete carrossel.dataset.ligado;
    });
  }
  return () => desligar.forEach((f) => f());
}
