// Removi a rolagem forçada para o topo no 'load' para não conflitar com a experiência do usuário

// FUNÇÃO DA CALCULADORA
function calcular() {
    const servico = document.getElementById("servico").value;
    const quantidade = parseInt(document.getElementById("quantidade").value);
    const complexidade = Number(document.getElementById("complexidade").value);
    const prazo = Number(document.getElementById("prazo").value);
    const resDiv = document.getElementById("resultado");
    const zapBtn = document.getElementById("whatsapp");

    if (!quantidade || quantidade <= 0) {
        resDiv.style.display = "block";
        resDiv.style.color = "#ff4d4d";
        resDiv.innerText = "⚠️ Informe a quantidade!";
        zapBtn.style.display = "none";
        return;
    }

    const tabelaPrecos = { 
        logo: 150, 
        slides: 12, 
        video: 80,
        reels: 100, 
        convite: 60 
    };

    const nomesServicos = { 
        logo: "Identidade Visual", 
        slides: "Slides", 
        video: "Edição de Vídeo",
        reels: "Reels para Instagram",
        convite: "Convite Virtual"
    };

    const valorBase = tabelaPrecos[servico] * quantidade;
    const valorFinal = valorBase * complexidade * prazo;

    // 1. Exibe o resultado primeiro
    resDiv.style.display = "block";
    resDiv.style.color = "#00ff9d";
    resDiv.innerHTML = `Valor Aproximado: R$ ${valorFinal.toLocaleString('pt-BR', {minimumFractionDigits: 2})}`;

    // 2. Configura o WhatsApp
    const seuNumero = "5583999438363"; 
    const texto = encodeURIComponent(
        `Olá Adrienny! Fiz uma simulação no seu site, gostaria de contratar seu serviço:\n\n` +
        `📌 Serviço: ${nomesServicos[servico]}\n` +
        `📦 Quantidade: ${quantidade}\n` +
        `💰 Estimativa: R$ ${valorFinal.toLocaleString('pt-BR', {minimumFractionDigits: 2})}`
    );

    zapBtn.href = `https://wa.me/${seuNumero}?text=${texto}`;
    zapBtn.style.display = "block";

    // --- CORREÇÃO: Rolar para o resultado e centralizar na tela ---
    setTimeout(() => {
        resDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 100); 
}