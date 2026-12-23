// Guarda o progresso no navegador local; nenhum dado sai da máquina.

const CHAVE = "grupo-tess:jornada:v1";

export function carregarProgresso() {
  try {
    const bruto = localStorage.getItem(CHAVE);
    return bruto ? JSON.parse(bruto) : null;
  } catch (erro) {
    console.warn("Grupo TESS: não foi possível ler o progresso salvo.", erro);
    return null;
  }
}

export function salvarProgresso(estado) {
  try {
    localStorage.setItem(CHAVE, JSON.stringify(estado));
  } catch (erro) {
    console.warn("Grupo TESS: não foi possível salvar o progresso.", erro);
  }
}

export function apagarProgresso() {
  try {
    localStorage.removeItem(CHAVE);
  } catch (erro) {
    console.warn("Grupo TESS: não foi possível apagar o progresso.", erro);
  }
}
