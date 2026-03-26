// Toggle chat window
function toggleChat() {
  const chatWindow = document.querySelector(".chat-window")
  chatWindow.classList.toggle("aberto")
}

// Handle notification button click
function notificar(botao, nomeCurso) {
  botao.classList.toggle("ativo")
  const mensagem = botao.classList.contains("ativo")
    ? `Você será notificado sobre o curso: ${nomeCurso}`
    : `Notificação removida para: ${nomeCurso}`

  addBotMessage(mensagem)
}

// Add bot message to chat
function addBotMessage(texto) {
  const chatMessages = document.getElementById("chatMessages")
  const messageDiv = document.createElement("div")
  messageDiv.className = "message bot"
  messageDiv.innerHTML = `<div class="message-content">${texto}</div>`
  chatMessages.appendChild(messageDiv)
  chatMessages.scrollTop = chatMessages.scrollHeight
}

// Add user message to chat
function addUserMessage(texto) {
  const chatMessages = document.getElementById("chatMessages")
  const messageDiv = document.createElement("div")
  messageDiv.className = "message user"
  messageDiv.innerHTML = `<div class="message-content">${texto}</div>`
  chatMessages.appendChild(messageDiv)
  chatMessages.scrollTop = chatMessages.scrollHeight
}

// Show typing indicator
function showTypingIndicator() {
  const chatMessages = document.getElementById("chatMessages")
  const typingDiv = document.createElement("div")
  typingDiv.className = "message bot"
  typingDiv.innerHTML = `<div class="typing-indicator">
        <span></span>
        <span></span>
        <span></span>
    </div>`
  chatMessages.appendChild(typingDiv)
  chatMessages.scrollTop = chatMessages.scrollHeight
  return typingDiv
}

// Handle option button clicks
function selectOption(opcao) {
  addUserMessage(opcao)
  const typingIndicator = showTypingIndicator()

  const respostas = {
    "Quais são os cursos disponíveis?":
      "Temos 3 cursos: Informática Básica, Gestão de Negócios e Marketing Digital. Todos totalmente gratuitos!",
    "Como me inscrever?":
      'Para se inscrever, clique no botão "Inscrever-se" no curso desejado e preencha o formulário com seus dados.',
    "Há suporte técnico?":
      "Sim! Estou aqui para ajudá-lo com qualquer dúvida. Você também pode entrar em contato com nosso suporte por email.",
    "Os cursos são realmente gratuitos?":
      "Sim! Todos os cursos oferecidos pelo Qualifica VIX são totalmente gratuitos para moradores de Vitória.",
    "Quando começam as próximas turmas?":
      "As datas das próximas turmas estão listadas em cada card. Fique atento às inscrições!",
    "Vou receber um certificado?":
      "Sim! Ao completar o curso com frequência mínima, você receberá um certificado reconhecido.",
    "Falar com um atendente":
      "Um atendente humano entrará em contato em breve. Por favor, aguarde! Você também pode nos contatar diretamente pelo email: contato@qualificavix.com ou telefone: (27) 1234-5678.",
  }

  setTimeout(() => {
    typingIndicator.remove()
    addBotMessage(respostas[opcao] || "Desculpe, não entendi sua pergunta.")
  }, 1500)
}
