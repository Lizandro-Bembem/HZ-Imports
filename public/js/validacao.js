// Devolve a mensagem de erro ou '' quando o valor está certo.
export function validar(campo, valor) {
  const v = valor.trim();
  if (campo === 'nome') return v.length < 2 ? 'Digite seu nome.' : '';
  if (campo === 'email') {
    if (!v) return 'Digite seu e-mail.';
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? '' : 'Esse e-mail parece incompleto. Use o formato nome@exemplo.com.';
  }
  if (campo === 'telefone') return /^\d{10,11}$/.test(v.replace(/\D/g, '')) ? '' : 'Digite o telefone com DDD, com 10 ou 11 números.';
  if (campo === 'senha') return valor ? '' : 'Digite sua senha.';
  if (campo === 'novaSenha') return valor.length < 8 ? 'Crie uma senha com pelo menos 8 caracteres.' : '';
  return '';
}
