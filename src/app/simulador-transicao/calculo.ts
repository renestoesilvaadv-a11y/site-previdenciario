export function comparar(mulher: boolean, nascimento: number, antes: number, total: number, carencia: number, hoje: number) {
  const minimo = (mulher ? 30 : 35) * 12;
  const limite = (mulher ? 62 : 65) * 12;
  const falta = Math.max(0, minimo - antes);
  const regras = ["Pontos", "Idade mínima progressiva", "Aposentadoria por idade", "Pedágio de 50%", "Pedágio de 100%"];
  return regras.map((nome, i) => {
    if (i === 3 && falta >= 24) return { nome, prazo: null, detalhe: "Exige mais de " + (mulher ? 28 : 33) + " anos de contribuição em 13/11/2019." };
    const tempo = [minimo, minimo, 180, minimo + falta / 2, minimo + falta][i];
    for (let prazo = 0; prazo <= 1200; prazo++) {
      const idade = hoje + prazo - nascimento;
      const ano = Math.floor((hoje + prazo) / 12);
      const pontos = Math.min(mulher ? 100 : 105, (mulher ? 86 : 96) + ano - 2019);
      const progressiva = Math.min(limite, (mulher ? 56 : 61) * 12 + 6 * (ano - 2019));
      const idadeMin = [0, progressiva, limite, 0, mulher ? 684 : 720][i];
      if (carencia + prazo < 180 || total + prazo + 1e-8 < tempo || idade < idadeMin) continue;
      if (i === 0 && idade + total + prazo < pontos * 12) continue;
      const criterio = i === 0 ? pontos + " pontos" : idadeMin ? duracao(idadeMin) + " de idade" : "Sem idade mínima";
      return { nome, prazo, detalhe: criterio + " e " + duracao(Math.ceil(tempo)) + " de contribuição" + (i >= 3 ? " (com pedágio, arredondado para cima)." : ".") };
    }
    return { nome, prazo: null, detalhe: "Fora do horizonte de 100 anos." };
  }).sort((a,b) => (a.prazo ?? Infinity) - (b.prazo ?? Infinity));
}

export function duracao(m: number) {
  const a = Math.floor(m / 12), r = m % 12;
  return [a ? a + (a === 1 ? " ano" : " anos") : "", r ? r + (r === 1 ? " mês" : " meses") : ""].filter(Boolean).join(" e ") || "0 meses";
}
