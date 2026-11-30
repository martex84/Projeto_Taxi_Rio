export default function extracaoToken(authorization: string): string {
  const bearer = 'Bearer';

  if (!authorization?.includes(bearer) && authorization?.split(' ').length == 2)
    throw new Error('O authorization está incorreto!');

  const tokenFormatado = authorization.replaceAll(bearer, '').trimStart();

  if (!tokenFormatado) throw new Error('Falha na formatação do token');

  return tokenFormatado;
}
