const fs = require("fs");

const registrar = (nombre, edad, animal, color, enfermedad) => {
  const nuevaCita = {
    nombre,
    edad,
    animal,
    color,
    enfermedad,
  };

  let citas = [];

  try {
    const contenido = fs.readFileSync("citas.json", "utf8");
    citas = JSON.parse(contenido);
  } catch (error) {
    citas = [];
  }

  citas.push(nuevaCita);

  fs.writeFileSync("citas.json", JSON.stringify(citas, null, 2), "utf8");
  console.log("Cita registrada con éxito.");
};

const leer = () => {
  try {
    const contenido = fs.readFileSync("citas.json", "utf8");
    const citas = JSON.parse(contenido);
    console.log(citas);
  } catch (error) {
    console.log("No se pudieron leer las citas.");
  }
};

module.exports = { registrar, leer };