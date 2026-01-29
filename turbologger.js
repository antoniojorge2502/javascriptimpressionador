export function turboLogger(mensagem, color = "blue") {
  const style = `color: ${color}`;

  console.log(`%c${mensagem}`, style);
}
