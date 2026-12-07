export function tratamentoNome(nome: string): string {
  if (!nome) throw new Error("Não foi passado um nome válido!");

  const letraInicial = nome.substring(0, 1).toUpperCase();
  const restanteNome = nome.substring(1, nome.length).toLowerCase();

  return letraInicial + restanteNome;
}
