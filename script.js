
const topics = {

  origen: {
    title: "Origen de la cultura michoacana",
    description: "La cultura michoacana tiene sus raíces en los antiguos pueblos que habitaron el occidente de México. Uno de los más importantes fue el pueblo purépecha, que se desarrolló principalmente en la región del lago de Pátzcuaro. Sus centros políticos y ceremoniales fueron Tzintzuntzan, Ihuatzio y Pátzcuaro. Su historia se formó mediante sus conocimientos, organización social, agricultura, religión, lengua y tradiciones. Con la llegada de los españoles en el siglo XVI, las culturas indígena y española entraron en contacto y dieron origen a nuevas expresiones culturales."
  },

  arquitectura: {
    title: "Diseños arquitectónicos",
    description: "La arquitectura de Michoacán refleja diferentes etapas históricas. En la época prehispánica destacan las yácatas de Tzintzuntzan, construcciones ceremoniales con una forma rectangular y semicircular, elaboradas con piedra y tierra. También sobresalen las plataformas y terrazas. Durante la época colonial se desarrollaron iglesias, conventos, plazas y edificios con influencia española. Actualmente, las construcciones tradicionales y los espacios históricos forman parte del patrimonio arquitectónico del estado."
  },

  pertenencia: {
    title: "Sentido de pertenencia",
    description: "El sentido de pertenencia es el sentimiento de formar parte de una comunidad y sentirse identificado con su historia, costumbres y tradiciones. En Michoacán se manifiesta mediante el orgullo por las raíces indígenas, la lengua purépecha, la gastronomía, la música, las artesanías y las celebraciones. Este sentimiento fortalece la unión entre las personas, promueve el respeto por sus orígenes y motiva a conservar el patrimonio cultural para las nuevas generaciones."
  },

  grupos: {
    title: "Grupos indígenas",
    description: "Michoacán cuenta con pueblos originarios que conservan conocimientos, costumbres y formas de organización propias. Entre ellos destacan los purépechas, nahuas, mazahuas y otomíes."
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

    // Quitar brillo de todos los botones
    buttons.forEach((item) => {
      item.classList.remove("active");
      item.setAttribute("aria-pressed", "false");
    });

    // Activar el botón seleccionado
    button.classList.add("active");
    button.setAttribute("aria-pressed", "true");

    // Cambiar la información
    title.textContent = topic.title;

    description.textContent = topic.description;

  });

});

// Configuración inicial
buttons.forEach((button) => {

  button.setAttribute(
    "aria-pressed",
    button.classList.contains("active") ? "true" : "false"
  );

});
