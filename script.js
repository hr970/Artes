const story = [
    { text: "Na frente do cinema iluminado, seis amigos estavam reunidos.", name: "SISTEMA" },
    { text: "Alana, Caio, Karieli, Matheus, Ana e Ágata.", name: "SISTEMA" },

    { name: "Caio", text: "Esse lugar é meio estranho de noite...", char: "char2" },
    { name: "Karieli", text: "Estranho nada, é incrível!", char: "char5" },
    { name: "Matheus", text: "Se acontecer alguma coisa, eu vou gravar tudo.", char: "char4" },

    { name: "Ana", text: "Eu juro… aquele cartaz se mexeu.", char: "char3" },
    { name: "Alana", text: "Eu também tô sentindo algo estranho...", char: "char1" },

    { name: "Agatha", text: "Não são os cartazes que estão mudando… somos nós que estamos sendo observados.", char: "char6" },

    { text: "As luzes piscam.\nUma… duas… três vezes.", name: "SISTEMA" },

    { text: "Os cartazes mudam.", name: "???" },
    { text: "Agora mostram os seis… exatamente ali.", name: "???" },

    { name: "Caio", text: "Ok… isso já passou do limite.", char: "char2" },

    { text: "A porta do cinema se abre sozinha.", name: "SISTEMA" },
    { text: "Um vento forte sai de dentro.", name: "SISTEMA" },

    { name: "Matheus", text: "Se isso é um filme… a gente já tá dentro.", char: "char4" },
    { name: "Karieli", text: "Então vamos ver o final.", char: "char5" },

    { name: "Alana", text: "A gente vai junto.", char: "char1" },

    { name: "Agatha", text: "Eu acho que… a gente já esteve aqui antes.", char: "char6" },

    { text: "Eles entram.", name: "SISTEMA" },
    { text: "A porta desaparece.", name: "SISTEMA" },

    { text: "O lugar muda… agora é um cinema vazio.", name: "SISTEMA" },

    { text: "Seis marcas aparecem no chão.", name: "SISTEMA" },

    { name: "Caio", text: "Isso não é bom.", char: "char2" },
    { name: "Agatha", text: "É pra gente ficar ali.", char: "char6" },

    { text: "Os nomes estão escritos nas marcas.", name: "SISTEMA" },

    { name: "Agatha", text: "Da outra vez… a gente ignorou isso.", char: "char6" },
    { name: "Alana", text: "E o que aconteceu?", char: "char1" },

    { name: "Agatha", text: "A gente foi colocado à força.", char: "char6" },

    { text: "O chão treme.", name: "SISTEMA" },

    { text: "Caio tenta fugir… mas desaparece.", name: "SISTEMA" },
    { text: "E reaparece na marca dele.", name: "SISTEMA" },

    { name: "Caio", text: "Eu não consegui sair...", char: "char2" },

    { text: "Todos se posicionam.", name: "SISTEMA" },

    { name: "Ana", text: "E você, Ágata?", char: "char3" },
    { name: "Agatha", text: "Eu não fiquei da última vez.", char: "char6" },

    { name: "Alana", text: "E o que aconteceu?", char: "char1" },

    { name: "Agatha", text: "Eu assisti vocês morrerem.", char: "char6" },

    { text: "O cinema se reconstrói ao redor deles.", name: "SISTEMA" },

    { text: "A tela acende.", name: "SISTEMA" },

    { text: "Eles aparecem no filme… correndo… morrendo.", name: "???" },

    { text: "A tela vira um espelho.", name: "???" },

    { text: "Uma sétima sombra aparece atrás deles.", name: "???" },

    { name: "Caio", text: "O que é isso…?", char: "char2" },
    { name: "Agatha", text: "O público.", char: "char6" },

    { text: "A tela mostra: SEGUNDA SESSÃO", name: "SISTEMA" },

    { name: "Ana", text: "A gente não vai sair daqui...", char: "char3" },

    { name: "Agatha", text: "Vai sim.", char: "char6" },

    { name: "Matheus", text: "Como?!", char: "char4" },

    { name: "Agatha", text: "A gente para de ser o filme.", char: "char6" },

    { text: "A sombra se aproxima.", name: "SISTEMA" },

    { text: "Mas ninguém se move.", name: "SISTEMA" },

    { text: "O cinema treme… irritado.", name: "SISTEMA" },

    { text: "A projeção falha.", name: "SISTEMA" },

    { text: "A sombra desaparece.", name: "SISTEMA" },

    { text: "As luzes acendem.", name: "SISTEMA" },

    { text: "A porta está aberta.", name: "SISTEMA" },

    { text: "Eles saem.", name: "SISTEMA" },

    { text: "Do lado de fora… tudo parece normal.", name: "SISTEMA" },

    { text: "Um novo cartaz aparece.", name: "???" },

    { text: "“SEM HISTÓRIA”", name: "???" },

    { text: "“ninguém assistiu”", name: "???" },

    { name: "Agatha", text: "Agora acabou.", char: "char6" },

    { text: "As luzes piscam novamente.", name: "SISTEMA" },

    { text: "SEGUNDA SESSÃO — EM BREVE", name: "???" }
];

let i = 0;
let typing = false;
let skip = false;
let voices = [];

const nameBox = document.getElementById("name");
const textBox = document.getElementById("text");
const container = document.getElementById("game-container");
const bg = document.getElementById("background");

// 🔊 VOZES
speechSynthesis.onvoiceschanged = () => {
    voices = speechSynthesis.getVoices();
};
voices = speechSynthesis.getVoices();

// 🎤 VOZES POR PERSONAGEM
function getVoiceConfig(nome) {

    const ptVoices = voices.filter(v => v.lang.toLowerCase().includes("pt"));

    // pega nomes das vozes
    function isFemale(v) {
        const n = v.name.toLowerCase();
        return n.includes("female") || n.includes("feminina") || n.includes("maria") || n.includes("luciana") || n.includes("helena");
    }

    function isMale(v) {
        const n = v.name.toLowerCase();
        return n.includes("male") || n.includes("masculina") || n.includes("daniel") || n.includes("ricardo") || n.includes("paulo");
    }

    const female = ptVoices.find(isFemale) || voices.find(isFemale) || ptVoices[0] || voices[0];
    const male = ptVoices.find(isMale) || voices.find(isMale) || ptVoices[1] || ptVoices[0] || voices[0];

    switch (nome) {

        // 👩 MULHERES
        case "Alana":
            return { voice: female, pitch: 1.1, rate: 1 };

        case "Ana":
            return { voice: female, pitch: 1.3, rate: 1.1 };

        case "Karieli":
            return { voice: female, pitch: 1.4, rate: 1 };

        case "Agatha":
            return { voice: female, pitch: 1.4, rate: 1.3 };

        // 👨 HOMENS
        case "Caio":
            return { voice: male, pitch: 0.8, rate: 0.9 };

        case "Matheus":
            return { voice: male, pitch: 0.7, rate: 0.45 };

        case "SISTEMA":
            return { voice: male, pitch: 0.1, rate: 1 };

        case "???":
            return { voice: male, pitch: 0.2, rate: 0.7 };

        default:
            return { voice: male, pitch: 1, rate: 1 };
    }
}

// 🔊 FALAR
function falar(nome, texto) {
    const msg = new SpeechSynthesisUtterance(texto);
    const cfg = getVoiceConfig(nome);

    msg.voice = cfg.voice;
    msg.pitch = cfg.pitch;
    msg.rate = cfg.rate;

    speechSynthesis.cancel();
    speechSynthesis.speak(msg);
}

// ✍️ TEXTO
function typeEffect(text) {
    typing = true;
    skip = false;
    textBox.innerHTML = "";
    let j = 0;

    function nextChar() {
        if (skip) {
            textBox.innerHTML = text;
            typing = false;
            return;
        }
        if (j < text.length) {
            textBox.innerHTML += text[j];
            j++;
            setTimeout(nextChar, 25);
        } else {
            typing = false;
        }
    }
    nextChar();
}

// 🎭 PERSONAGENS
function updateCharacters(charId) {
    document.querySelectorAll('.character').forEach(el => {
        el.classList.remove('active');
    });

    if (charId) {
        const el = document.getElementById(charId);
        if (el) el.classList.add('active');
    }
}

// 🎬 CENÁRIO
function updateBackground(text) {

    // 🎬 entrou no cinema
    if (text.includes("Eles entram")) {
        bg.style.opacity = 0;

        setTimeout(() => {
            bg.src = "img/cinema.png";
            bg.style.opacity = 1;
        }, 300);
    }

    // 🌆 FINAL (imagem que você mandou)
    if (text.includes("Eles saem")) {
        bg.style.opacity = 0;

        setTimeout(() => {
            bg.src = "img/final.png"; // 👈 SUA IMAGEM AQUI
            bg.style.opacity = 1;
        }, 300);
    }

    // 🌃 fallback (caso use outra fala)
    if (text.includes("Do lado de fora")) {
        bg.style.opacity = 0;

        setTimeout(() => {
            bg.src = "img/final.png";
            bg.style.opacity = 1;
        }, 300);
    }
}

// ▶️ NEXT
function next() {
    if (typing) {
        skip = true;
        return;
    }

    if (i < story.length) {
        const step = story[i];

        nameBox.innerText = step.name || "";
        typeEffect(step.text);

        falar(step.name, step.text);
        updateCharacters(step.char);
        updateBackground(step.text);

        i++;
    } else {
        textBox.innerText = "Fim.";
    }
}

// 👆 CLIQUE
container.addEventListener("click", () => {
    speechSynthesis.resume();
    next();
});