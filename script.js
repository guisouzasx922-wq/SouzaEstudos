const QUESTOES_BASE = "https://app.enemestudos.com.br/questoes";

const MATERIAS = {
    "Matemática": ["Aritmética", "Álgebra", "Geometria Plana", "Geometria Espacial", "Geometria Analítica", "Trigonometria", "Funções", "Progressões (PA e PG)", "Estatística", "Probabilidade", "Análise Combinatória", "Matemática Financeira"],
    "Linguagens": ["Interpretação de Texto", "Gramática", "Ortografia", "Sintaxe", "Semântica", "Figuras de Linguagem", "Gêneros Textuais", "Literatura", "Modernismo", "Arte", "Educação Física"],
    "Biologia": ["Ecologia", "Genética", "Evolução", "Citologia", "Histologia", "Fisiologia Humana", "Botânica", "Zoologia", "Microbiologia", "Biotecnologia"],
    "Física": ["Mecânica", "Cinemática", "Dinâmica", "Trabalho e Energia", "Hidrostática", "Termologia", "Ondulatória", "Óptica", "Eletricidade"],
    "Química": ["Química Geral", "Estequiometria", "Soluções", "Funções Inorgânicas", "Química Orgânica", "Eletroquímica", "Termoquímica", "Cinética Química", "Equilíbrio Químico"],
    "História": ["Brasil Colônia", "Brasil Império", "República", "Era Vargas", "Ditadura Militar", "História Antiga", "Idade Média", "Idade Moderna", "Revolução Francesa", "Revolução Industrial", "Guerras Mundiais", "Guerra Fria"],
    "Geografia": ["Cartografia", "Climatologia", "Relevo", "Hidrografia", "Biomas", "Globalização", "Geopolítica", "População", "Urbanização", "Agricultura", "Industrialização", "Questões Ambientais"],
    "Filosofia": ["Filosofia Antiga", "Filosofia Moderna", "Ética", "Política", "Lógica"],
    "Sociologia": ["Cultura", "Cidadania", "Movimentos Sociais", "Trabalho", "Desigualdade Social", "Globalização"],
    "Inglês": ["Interpretação de Texto", "Vocabulário", "Gramática", "Charges e Tirinhas"]
};

function slugify(s) {
    return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

function buildMateriaLink(materia, assunto) {
    const a = document.createElement("a");
    a.href = `${QUESTOES_BASE}?materia=${slugify(materia)}&assunto=${slugify(assunto)}`;
    a.textContent = assunto;
    return a;
}

function renderDesktopNav() {
    const list = document.getElementById("materiasList");
    Object.entries(MATERIAS).forEach(([materia, assuntos]) => {
        const li = document.createElement("li");
        li.className = "materia-item";
        const toggle = document.createElement("button");
        toggle.className = "materia-toggle";
        toggle.setAttribute("aria-expanded", "false");
        toggle.innerHTML = `${materia} <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><polyline points="6 9 12 15 18 9"/></svg>`;
        const panel = document.createElement("div");
        panel.className = "materia-panel";
        assuntos.forEach(assunto => panel.appendChild(buildMateriaLink(materia, assunto)));
        toggle.addEventListener("click", () => {
            const isOpen = panel.classList.contains("open");
            document.querySelectorAll(".materia-panel.open").forEach(p => p.classList.remove("open"));
            document.querySelectorAll('.materia-toggle[aria-expanded="true"]').forEach(t => t.setAttribute("aria-expanded", "false"));
            if (!isOpen) { panel.classList.add("open"); toggle.setAttribute("aria-expanded", "true"); }
        });
        li.appendChild(toggle);
        li.appendChild(panel);
        list.appendChild(li);
    });
    document.addEventListener("click", (e) => {
        if (!e.target.closest(".materia-item")) {
            document.querySelectorAll(".materia-panel.open").forEach(p => p.classList.remove("open"));
            document.querySelectorAll('.materia-toggle[aria-expanded="true"]').forEach(t => t.setAttribute("aria-expanded", "false"));
        }
    });
}

function renderMobileNav() {
    const wrap = document.getElementById("mobileMenu");
    Object.entries(MATERIAS).forEach(([materia, assuntos]) => {
        const details = document.createElement("details");
        details.style.borderBottom = "1px solid var(--line)";
        details.style.padding = "10px 0";
        const summary = document.createElement("summary");
        summary.textContent = materia;
        summary.style.fontWeight = "600";
        summary.style.cursor = "pointer";
        details.appendChild(summary);
        const box = document.createElement("div");
        box.style.display = "flex";
        box.style.flexDirection = "column";
        box.style.gap = "6px";
        box.style.padding = "10px 4px 4px";
        assuntos.forEach(assunto => {
            const a = buildMateriaLink(materia, assunto);
            a.style.fontSize = "0.9rem";
            a.style.color = "var(--ink-soft)";
            box.appendChild(a);
        });
        details.appendChild(box);
        wrap.appendChild(details);
    });
}

renderDesktopNav();
renderMobileNav();

const menuToggle = document.getElementById("menuToggle");
const mobileMenu = document.getElementById("mobileMenu");
menuToggle.addEventListener("click", () => {
    const open = mobileMenu.style.display === "block";
    mobileMenu.style.display = open ? "none" : "block";
    menuToggle.setAttribute("aria-expanded", String(!open));
});

const header = document.getElementById("siteHeader");
window.addEventListener("scroll", () => header.classList.toggle("scrolled", window.scrollY > 8), { passive: true });

const textarea = document.getElementById("redacao-texto");
const wordCountText = document.getElementById("wordCountText");
const wordCounter = document.getElementById("wordCounter");
textarea.addEventListener("input", () => {
    const words = textarea.value.trim().split(/\s+/).filter(Boolean);
    const count = words.length;
    wordCountText.textContent = `${count} palavra${count === 1 ? "" : "s"}`;
    wordCounter.classList.toggle("low", !(count >= 200 && count <= 400));
});
const toggleMensal = document.getElementById("toggleMensal");
const toggleAnual = document.getElementById("toggleAnual");
const premiumPrice = document.getElementById("premiumPrice");
const planoNota = document.getElementById("planoNota");
function setCiclo(anual) {
    toggleMensal.classList.toggle("active", !anual);
    toggleAnual.classList.toggle("active", anual);
    toggleMensal.setAttribute("aria-pressed", String(!anual));
    toggleAnual.setAttribute("aria-pressed", String(anual));
    premiumPrice.innerHTML = anual ? "R$ 14,90<span>/mês, cobrado em parcela anual</span>" : "R$ 29,90<span>/mês</span>";
    planoNota.textContent = anual ? "Cobrança única anual, ideal pra quem já decidiu focar até a prova." : "Cobrança recorrente no cartão de crédito.";
}
toggleMensal.addEventListener("click", () => setCiclo(false));
toggleAnual.addEventListener("click", () => setCiclo(true));

document.querySelectorAll(".faq-q").forEach(btn => {
    btn.addEventListener("click", () => {
        const answer = btn.nextElementSibling;
        const isOpen = btn.getAttribute("aria-expanded") === "true";
        document.querySelectorAll(".faq-q").forEach(b => { b.setAttribute("aria-expanded", "false"); b.nextElementSibling.style.maxHeight = null; });
        if (!isOpen) { btn.setAttribute("aria-expanded", "true"); answer.style.maxHeight = answer.scrollHeight + "px"; }
    });
});

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add("in"); observer.unobserve(entry.target); } });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

/* =========================================================================
   LOGIN — Google Identity Services (OAuth 2.0)
   -------------------------------------------------------------------------
   Pra funcionar de verdade, crie um Client ID OAuth 2.0 em
   https://console.cloud.google.com/apis/credentials (tipo "Web application"),
   registre este domínio em "Authorized JavaScript origins" e cole o ID abaixo.
   Sem um Client ID válido, o botão do Google mostra um aviso de configuração.
   ========================================================================= */
const GOOGLE_CLIENT_ID = "696380667525-d0d7rgp5orie3odshi37rau144kl09sr.apps.googleusercontent.com";

function decodeJwt(token) {
    try {
        const base64Url = token.split(".")[1];
        const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
        const json = decodeURIComponent(
            atob(base64).split("").map(c => "%" + c.charCodeAt(0).toString(16).padStart(2, "0")).join("")
        );
        return JSON.parse(json);
    } catch (err) {
        console.error("Não foi possível decodificar o token de identidade do Google.", err);
        return null;
    }
}

function currentUser() {
    const raw = localStorage.getItem("ee_user");
    return raw ? JSON.parse(raw) : null;
}

function handleCredentialResponse(response) {
    // Aqui, no cliente, apenas decodificamos o payload do JWT pra exibir nome/foto.
    // Numa entrega real, este mesmo token (response.credential) deve ser enviado
    // ao backend (rota tRPC) para verificação de assinatura junto ao Google antes
    // de abrir sessão — nunca confie no payload decodificado no navegador sozinho.
    const payload = decodeJwt(response.credential);
    if (!payload) return;
    const user = { sub: payload.sub, name: payload.name, email: payload.email, picture: payload.picture };
    localStorage.setItem("ee_user", JSON.stringify(user));
    renderAuthState();
    updateUsagePill();
}

function renderAuthState() {
    const googleSlot = document.getElementById("googleBtnContainer");
    const chip = document.getElementById("userChip");
    const user = currentUser();
    if (!user) {
        chip.style.display = "none";
        googleSlot.style.display = "block";
        return;
    }
    googleSlot.style.display = "none";
    chip.style.display = "flex";
    const avatar = document.getElementById("userAvatar");
    avatar.src = user.picture || "";
    avatar.alt = user.name || user.email || "Usuário";
    document.getElementById("userName").textContent = user.name ? user.name.split(" ")[0] : user.email;
}

function initGoogleSignIn(attempt = 0) {
    if (!window.google || !google.accounts || !google.accounts.id) {
        if (attempt > 20) {
            document.getElementById("googleBtnContainer").innerHTML =
                '<span style="font-family:var(--font-mono); font-size:0.68rem; color:var(--ink-soft);">Login do Google indisponível</span>';
            return;
        }
        setTimeout(() => initGoogleSignIn(attempt + 1), 250);
        return;
    }
    try {
        google.accounts.id.initialize({
            client_id: GOOGLE_CLIENT_ID,
            callback: handleCredentialResponse,
            auto_select: false,
            cancel_on_tap_outside: true,
        });
        google.accounts.id.renderButton(document.getElementById("googleBtnContainer"), {
            theme: "outline", size: "medium", shape: "pill", text: "signin_with", locale: "pt-BR",
        });
    } catch (err) {
        console.error("Erro ao inicializar o Google Identity Services — verifique o GOOGLE_CLIENT_ID.", err);
        document.getElementById("googleBtnContainer").innerHTML =
            '<span style="font-family:var(--font-mono); font-size:0.68rem; color:var(--clay);">Configure o GOOGLE_CLIENT_ID em script.js</span>';
    }
    renderAuthState();
}

document.getElementById("signOutBtn").addEventListener("click", () => {
    localStorage.removeItem("ee_user");
    if (window.google && google.accounts && google.accounts.id) {
        google.accounts.id.disableAutoSelect();
    }
    renderAuthState();
    updateUsagePill();
});

initGoogleSignIn();

/* =========================================================================
   CONFIGURAÇÃO DA IA — chave de API (OpenAI, modelo gpt-4o-mini)
   ========================================================================= */
const OPENAI_KEY_STORAGE = "ee_openai_key";
const getOpenAiKey = () => localStorage.getItem(OPENAI_KEY_STORAGE) || "";

const aiConfigModal = document.getElementById("aiConfigModal");
function openAiConfigModal() {
    document.getElementById("openaiKeyInput").value = getOpenAiKey();
    aiConfigModal.style.display = "flex";
}
function closeAiConfigModal() { aiConfigModal.style.display = "none"; }

document.getElementById("openAiConfig").addEventListener("click", openAiConfigModal);
document.getElementById("closeAiConfig").addEventListener("click", closeAiConfigModal);
aiConfigModal.addEventListener("click", (e) => { if (e.target === aiConfigModal) closeAiConfigModal(); });
document.getElementById("saveAiKey").addEventListener("click", () => {
    const val = document.getElementById("openaiKeyInput").value.trim();
    if (val) localStorage.setItem(OPENAI_KEY_STORAGE, val);
    closeAiConfigModal();
});
document.getElementById("clearAiKey").addEventListener("click", () => {
    localStorage.removeItem(OPENAI_KEY_STORAGE);
    document.getElementById("openaiKeyInput").value = "";
});

/* =========================================================================
   REGRAS DE USO — trial gratuito (1 redação) vs. plano premium (60/mês)
   ========================================================================= */
const FREE_LIMIT_REDACOES = 1;
const PREMIUM_LIMIT_REDACOES = 60;

function getUsage(email) {
    const raw = localStorage.getItem(`ee_usage_${email}`);
    return raw ? JSON.parse(raw) : { redacoesUsadas: 0, premium: false };
}
function saveUsage(email, usage) {
    localStorage.setItem(`ee_usage_${email}`, JSON.stringify(usage));
}

function updateUsagePill() {
    const pill = document.getElementById("usagePill");
    const user = currentUser();
    if (!user) {
        pill.textContent = "Faça login pra corrigir sua redação";
        pill.className = "usage-pill warn";
        return;
    }
    const usage = getUsage(user.email);
    const limit = usage.premium ? PREMIUM_LIMIT_REDACOES : FREE_LIMIT_REDACOES;
    const restantes = Math.max(0, limit - usage.redacoesUsadas);
    pill.textContent = `${restantes} de ${limit} correç${restantes === 1 ? "ão restante" : "ões restantes"} neste ciclo`;
    pill.className = "usage-pill " + (restantes > 0 ? "ok" : "warn");
}
updateUsagePill();

/* =========================================================================
   CORREÇÃO DE REDAÇÃO — integração com IA seguindo a matriz do INEP
   -------------------------------------------------------------------------
   Chama diretamente a API da OpenAI (gpt-4o-mini) a partir do navegador,
   usando a chave configurada em "Configurar IA". Isso é adequado para este
   protótipo/demo; numa entrega de produção, esta chamada deve passar por um
   endpoint tRPC no backend, que guarda a chave em segredo no servidor.
   ========================================================================= */
const ENEM_SYSTEM_PROMPT = `Você é um corretor oficial de redações do ENEM e segue rigorosamente a matriz de referência de correção do INEP, avaliando o texto do estudante segundo as 5 competências oficiais:

Competência I — Domínio da modalidade escrita formal da Língua Portuguesa (gramática, ortografia, morfossintaxe, propriedade vocabular).
Competência II — Compreensão da proposta e aplicação de conceitos de várias áreas do conhecimento para desenvolver o tema dentro da estrutura dissertativo-argumentativa, sem fugir ou tangenciar o tema.
Competência III — Seleção, organização, relação e interpretação de informações, fatos, opiniões e argumentos em defesa de um ponto de vista, com projeto de texto coerente e bem estruturado.
Competência IV — Conhecimento dos mecanismos linguísticos necessários pra construção da argumentação (coesão textual, uso de conectivos, articuladores e referenciação).
Competência V — Elaboração de proposta de intervenção pro problema abordado, respeitando os direitos humanos, detalhando de forma explícita agente, ação, modo/meio, efeito e finalidade.

Cada competência recebe uma nota inteira entre 0 e 200, obrigatoriamente em múltiplos de 40 (0, 40, 80, 120, 160 ou 200), exatamente como no critério oficial do ENEM. Escreva os comentários em português do Brasil, direto e construtivo, apontando o principal acerto e o principal ponto de melhoria de cada competência. Responda apenas no formato JSON estruturado solicitado, sem nenhum texto fora do JSON.`;

const CORRECAO_JSON_SCHEMA = {
    name: "correcao_enem",
    strict: true,
    schema: {
        type: "object",
        properties: {
            competencia1: {
                type: "object",
                properties: { nota: { type: "integer", enum: [0, 40, 80, 120, 160, 200] }, comentario: { type: "string" } },
                required: ["nota", "comentario"], additionalProperties: false,
            },
            competencia2: {
                type: "object",
                properties: { nota: { type: "integer", enum: [0, 40, 80, 120, 160, 200] }, comentario: { type: "string" } },
                required: ["nota", "comentario"], additionalProperties: false,
            },
            competencia3: {
                type: "object",
                properties: { nota: { type: "integer", enum: [0, 40, 80, 120, 160, 200] }, comentario: { type: "string" } },
                required: ["nota", "comentario"], additionalProperties: false,
            },
            competencia4: {
                type: "object",
                properties: { nota: { type: "integer", enum: [0, 40, 80, 120, 160, 200] }, comentario: { type: "string" } },
                required: ["nota", "comentario"], additionalProperties: false,
            },
            competencia5: {
                type: "object",
                properties: { nota: { type: "integer", enum: [0, 40, 80, 120, 160, 200] }, comentario: { type: "string" } },
                required: ["nota", "comentario"], additionalProperties: false,
            },
            parecer_geral: { type: "string" },
        },
        required: ["competencia1", "competencia2", "competencia3", "competencia4", "competencia5", "parecer_geral"],
        additionalProperties: false,
    },
};

async function corrigirRedacao(texto, tema) {
    // Agora fazemos a requisição para a nossa própria rota interna
    const response = await fetch("/api/corrigir", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ texto, tema }),
    });

    if (!response.ok) {
        const errBody = await response.json().catch(() => null);
        const msg = (errBody && errBody.error) || `Erro ${response.status} ao processar a correção.`;
        throw new Error(msg);
    }

    const data = await response.json();
    return data; // Retorna o objeto JSON da correção pronto para o renderResultado
}

function showResultState(state, message) {
    document.getElementById("resultEmpty").style.display = state === "empty" ? "flex" : "none";
    document.getElementById("resultLoading").style.display = state === "loading" ? "flex" : "none";
    const errEl = document.getElementById("resultError");
    errEl.style.display = state === "error" ? "block" : "none";
    if (state === "error") errEl.textContent = message;
    if (state !== "result") {
        document.getElementById("competenciasBox").style.display = "none";
        document.getElementById("compTotal").style.display = "none";
        document.getElementById("parecerGeral").style.display = "none";
    }
}

function renderResultado(result) {
    const comps = [
        ["c1", result.competencia1, "I"],
        ["c2", result.competencia2, "II"],
        ["c3", result.competencia3, "III"],
        ["c4", result.competencia4, "IV"],
        ["c5", result.competencia5, "V"],
    ];
    let total = 0;
    comps.forEach(([id, comp]) => {
        total += comp.nota;
        document.getElementById(`fill-${id}`).style.width = `${(comp.nota / 200) * 100}%`;
        document.getElementById(`score-${id}`).textContent = `${comp.nota}/200`;
    });
    document.getElementById("notaFinal").innerHTML =
        `${total}<span style="font-family:var(--font-body); font-size:1rem; color:var(--ink-soft);">/1000</span>`;

    const parecer = document.getElementById("parecerGeral");
    const comentarios = comps
        .map(([, comp, numeral]) => `<strong style="display:inline; text-transform:none; font-family:var(--font-body); font-size:0.86rem;">Competência ${numeral}:</strong> ${comp.comentario}`)
        .join("<br><br>");
    parecer.innerHTML = `<strong>Parecer geral</strong>${result.parecer_geral}<br><br>${comentarios}`;

    showResultState("result");
    document.getElementById("competenciasBox").style.display = "flex";
    document.getElementById("compTotal").style.display = "flex";
    parecer.style.display = "block";
}

document.getElementById("enviarRedacao").addEventListener("click", async () => {
    const btn = document.getElementById("enviarRedacao");
    const hint = document.getElementById("editorHint");
    const texto = textarea.value.trim();
    const tema = document.getElementById("tema-select").value;
    hint.textContent = "";
    hint.className = "editor-hint";

    if (!texto) { textarea.focus(); return; }

    const user = currentUser();
    if (!user) {
        hint.textContent = "Faça login com sua conta Google pra enviar a redação para correção.";
        hint.classList.add("warn");
        return;
    }

    const usage = getUsage(user.email);
    const limit = usage.premium ? PREMIUM_LIMIT_REDACOES : FREE_LIMIT_REDACOES;
    if (usage.redacoesUsadas >= limit) {
        hint.textContent = "Você atingiu o limite de correções do seu plano atual. Veja os planos disponíveis abaixo.";
        hint.classList.add("warn");
        document.getElementById("planos").scrollIntoView({ behavior: "smooth" });
        return;
    }

    const words = texto.split(/\s+/).filter(Boolean).length;
    if (words < 100) {
        hint.textContent = "Redação bem curta — o ideal são entre 200 e 400 palavras, mas a correção seguirá mesmo assim.";
        hint.classList.add("warn");
    }

    btn.disabled = true;
    btn.textContent = "Corrigindo…";
    showResultState("loading");

    try {
        const result = await corrigirRedacao(texto, tema);
        renderResultado(result);
        usage.redacoesUsadas += 1;
        saveUsage(user.email, usage);
        updateUsagePill();
    } catch (err) {
        showResultState("error", err.message || "Não foi possível corrigir a redação agora. Tente novamente.");
    } finally {
        btn.disabled = false;
        btn.textContent = "Enviar para correção";
    }
});
