export function formatarNota(nota) {
  if (!nota) {
    return 'Sem nota';
  }

  const valor = nota * 10;
  const inteira = Math.floor(valor / 10);
  const decimal = valor % 10;

  return `★ ${inteira},${decimal}`;
}