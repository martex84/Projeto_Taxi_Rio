export function tratamentoDataValue(dados: any, mensagemErro: string): any {
  const dadosTratados = dados?.dataValues;

  if (!dadosTratados) throw new Error(mensagemErro);

  return dadosTratados;
}
