const quotes = [
  "A vida é curta. Aproveite cada segundo!",
  "O sucesso é feito de pequenos esforços diários.",
  "Quem corre atrás, alcança!",
  "Você é capaz de muito mais do que imagina."
];

function generateQuote() {
  const q = quotes[Math.floor(Math.random() * quotes.length)];
  document.getElementById("quote").textContent = q;
}
