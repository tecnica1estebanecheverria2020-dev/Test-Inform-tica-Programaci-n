const questions = [
  {
    question: "Cuando algo no funciona, tu primer instinto es...",
    options: [
      { text: "Abrir y revisar físicamente qué está mal", informatica: 2, programacion: 0 },
      { text: "Analizar el problema paso a paso en tu mente", informatica: 0, programacion: 2 },
    ],
  },
  {
    question: "En un grupo de trabajo, naturalmente terminas...",
    options: [
      { text: "Asegurándote de que todo esté funcionando correctamente", informatica: 2, programacion: 1 },
      { text: "Buscando formas nuevas o más eficientes de hacer las cosas", informatica: 0, programacion: 2 },
    ],
  },
  {
    question: "Si tuvieras que enseñar algo técnico, preferirías...",
    options: [
      { text: "Mostrar cómo funciona con ejemplos prácticos", informatica: 2, programacion: 0 },
      { text: "Explicar el concepto desde la teoría", informatica: 0, programacion: 2 },
    ],
  },
  {
    question: "Te sientes más motivado cuando...",
    options: [
      { text: "Ves resultados inmediatos de tu trabajo", informatica: 2, programacion: 1 },
      { text: "Resuelves un problema complejo y desafiante", informatica: 0, programacion: 2 },
    ],
  },
  {
    question: "Cuando aprendes algo nuevo, prefieres...",
    options: [
      { text: "Experimentar directamente y probar cosas", informatica: 2, programacion: 0 },
      { text: "Entender completamente la lógica antes de intentar", informatica: 0, programacion: 2 },
    ],
  },
  {
    question: "En una conversación, normalmente hablas de...",
    options: [
      { text: "Cómo están funcionando las cosas en general", informatica: 2, programacion: 1 },
      { text: "Cómo podrían mejorar o ser diferentes las cosas", informatica: 0, programacion: 2 },
    ],
  },
  {
    question: "Si tuvieras un proyecto personal, te enfocarías en...",
    options: [
      { text: "Que todo esté bien estructurado y sin errores", informatica: 2, programacion: 1 },
      { text: "Que sea original e innovador", informatica: 0, programacion: 2 },
    ],
  },
  {
    question: "Trabajar en equipo te resulta mejor cuando...",
    options: [
      { text: "Cada persona tiene tareas claras y definidas", informatica: 2, programacion: 0 },
      { text: "Hay libertad para experimentar y proponer ideas", informatica: 0, programacion: 2 },
    ],
  },
  {
    question: "Tu mayor fortaleza probablemente es...",
    options: [
      { text: "La precisión y atención al detalle", informatica: 2, programacion: 1 },
      { text: "La creatividad y resolución de problemas nuevos", informatica: 0, programacion: 2 },
    ],
  },
  {
    question: "En el futuro, te ves mejor en un rol donde...",
    options: [
      { text: "Mantienes sistemas funcionando de forma confiable", informatica: 2, programacion: 0 },
      { text: "Creas soluciones que otros usarán y disfrutarán", informatica: 0, programacion: 2 },
    ],
  },
]

let currentQuestion = 0
let scores = { informatica: 0, programacion: 0 }
let userAnswers = []
let randomizedQuestions = []

function shuffleArray(array) {
  const shuffled = [...array]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }
  return shuffled
}

function startTest() {
  randomizedQuestions = shuffleArray(questions).map((q) => ({
    ...q,
    options: shuffleArray(q.options),
  }))

  currentQuestion = 0
  scores = { informatica: 0, programacion: 0 }
  userAnswers = []

  document.getElementById("welcomeSection").classList.add("hidden")
  document.getElementById("testSection").classList.remove("hidden")
  loadQuestion()
}

function loadQuestion() {
  const question = randomizedQuestions[currentQuestion]
  document.getElementById("questionText").textContent = question.question
  document.getElementById("questionNumber").textContent = currentQuestion + 1

  const progress = (currentQuestion / randomizedQuestions.length) * 100
  document.getElementById("progressFill").style.width = progress + "%"

  const optionsContainer = document.getElementById("optionsContainer")
  optionsContainer.innerHTML = ""

  question.options.forEach((option, index) => {
    const button = document.createElement("button")
    button.className = "option"
    button.textContent = option.text
    button.onclick = () => selectOption(index, option)
    optionsContainer.appendChild(button)
  })
}

function selectOption(index, option) {
  scores.informatica += option.informatica
  scores.programacion += option.programacion
  userAnswers.push({
    question: randomizedQuestions[currentQuestion].question,
    answer: option.text,
  })

  const buttons = document.querySelectorAll(".option")
  buttons[index].classList.add("selected")

  buttons.forEach((btn) => (btn.disabled = true))

  setTimeout(() => {
    currentQuestion++
    if (currentQuestion < randomizedQuestions.length) {
      loadQuestion()
    } else {
      showResults()
    }
  }, 800)
}

function showResults() {
  document.getElementById("testSection").classList.add("hidden")
  document.getElementById("resultsSection").classList.remove("hidden")

  const total = scores.informatica + scores.programacion
  const informaticaPercent = Math.round((scores.informatica / total) * 100)
  const programacionPercent = Math.round((scores.programacion / total) * 100)

  document.getElementById("informaticaPercent").textContent = informaticaPercent + "%"
  document.getElementById("programacionPercent").textContent = programacionPercent + "%"

  document.getElementById("informaticaFill").style.width = informaticaPercent + "%"
  document.getElementById("programacionFill").style.width = programacionPercent + "%"

  let recommendedCareer, emoji
  if (informaticaPercent > programacionPercent) {
    recommendedCareer = "Técnico en Informática Personal y Profesional"
    emoji = "📱"
  } else {
    recommendedCareer = "Técnico en Programación"
    emoji = "💻"
  }

  document.getElementById("recommendationEmoji").textContent = emoji
  document.getElementById("recommendationTitle").textContent = "¡Felicidades!"
  document.getElementById("recommendationSubtitle").textContent = `Tu carrera ideal es: ${recommendedCareer}`
}

function downloadResults() {
  let csvContent = "data:text/csv;charset=utf-8,"
  csvContent += "E.E.S.T Nº1 - ESTEBAN ECHEVERRIA\n"
  csvContent += "Test de Orientación Vocacional - Carreras Tecnológicas\n\n"
  csvContent += `Técnico en Informática,${document.getElementById("informaticaPercent").textContent}\n`
  csvContent += `Técnico en Programación,${document.getElementById("programacionPercent").textContent}\n\n`
  csvContent +=
    "Recomendación," +
    document.getElementById("recommendationSubtitle").textContent.replace("Tu carrera ideal es: ", "") +
    "\n\n"
  csvContent += "Respuestas Detalladas\n"
  csvContent += "Pregunta,Respuesta\n"

  userAnswers.forEach((answer) => {
    csvContent += `"${answer.question}","${answer.answer}"\n`
  })

  const encodedUri = encodeURI(csvContent)
  const link = document.createElement("a")
  link.setAttribute("href", encodedUri)
  link.setAttribute("download", "resultados_test_carreras_EEST1.csv")
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}

function restartTest() {
  currentQuestion = 0
  scores = { informatica: 0, programacion: 0 }
  userAnswers = []
  randomizedQuestions = []
  document.getElementById("resultsSection").classList.add("hidden")
  document.getElementById("welcomeSection").classList.remove("hidden")
}
