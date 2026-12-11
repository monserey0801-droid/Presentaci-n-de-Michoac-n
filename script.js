
const topics = {
  grupos: {
    title: "Grupos indígenas",
    description: "Michoacán cuenta con pueblos originarios que conservan conocimientos, costumbres y formas de organización propias. Entre ellos destaca el pueblo purépecha; también hay presencia de comunidades mazahuas, nahuas y otomíes."
  },

  importancia: {
    title: "Importancia de la cultura",
    description: "La cultura fortalece la identidad, une a las comunidades y permite transmitir conocimientos. También ayuda a comprender nuestra historia y respetar distintas formas de vivir."
  },

  lenguas: {
    title: "Lenguas",
    description: "En Michoacán se hablan lenguas originarias como el purépecha, el mazahua, el náhuatl y el otomí. Las lenguas conservan la memoria y los conocimientos de los pueblos."
  },

  tradiciones: {
    title: "Tradiciones",
    description: "Las fiestas comunitarias, la Noche de Muertos, la música y las danzas forman parte de las tradiciones que dan identidad a Michoacán."
  },

  valores: {
    title: "Valores",
    description: "El respeto, la solidaridad, la cooperación y el sentido de comunidad son valores que se transmiten mediante la familia, la escuela y la convivencia."
  },

  socializacion: {
    title: "Socialización",
    description: "Es el proceso por el cual aprendemos normas, valores, costumbres y formas de relacionarnos. La familia y la comunidad tienen un papel importante."
  },

  transformacion: {
    title: "Transformación social",
    description: "La cultura cambia con el tiempo debido a la educación, la tecnología, la migración y el contacto entre comunidades."
  },

  vida: {
    title: "Vida cotidiana",
    description: "La cultura está presente en la comida, la manera de hablar, las celebraciones, la vestimenta, las actividades familiares y la convivencia."
  },

  laboral: {
    title: "Aspecto laboral",
    description: "La agricultura, la artesanía, el comercio y el turismo son actividades que forman parte de la vida económica y cultural de Michoacán."
  },

  estado: {
    title: "Cultura y Estado",
    description: "Las instituciones y las leyes pueden apoyar la protección del patrimonio cultural, las lenguas indígenas y las expresiones tradicionales."
  }
};

const buttons = document.querySelectorAll(".topic-button");
const title = document.getElementById("topic-title");
const description = document.getElementById("topic-description");

buttons.forEach((button) => {
  button.addEventListener("click", () => {

    const topic = topics[button.dataset.topic];

    if (!topic) return;

    buttons.forEach((item) => {
      item.classList.remove("active");
      item.setAttribute("aria-pressed", "false");
    });

    button.classList.add("active");
    button.setAttribute("aria-pressed", "true");

    title.textContent = topic.title;
    description.textContent = topic.description;
  });
});

buttons.forEach((button) => {
  button.setAttribute(
    "aria-pressed",
    button.classList.contains("active") ? "true" : "false"
  );
});
