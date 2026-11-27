
export function formatarNota(nota) {
if (!nota) {
    return 'Sem nota';
  }

const valor = nota * 10;
const inteira = Math.floor(valor / 10);
const decimal = valor % 10;

  return `★ ${inteira},${decimal}`;
}

export function formatarDuracao(duracao) {
if (!duracao) {
    return '';
  }

  const horas = Math.floor(duracao / 60);
  const minutos = duracao % 60;

  if (horas === 0) {
    return `${minutos}min`;
  }

  if (minutos === 0) {
    return `${horas}h`;
  }

  return `${horas}h ${minutos}min`;
}
