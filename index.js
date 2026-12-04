function ship(persona1, persona2) {
  const porcentaje = Math.floor(Math.random() * 101);

  return {
    pareja: `${persona1} ❤️ ${persona2}`,
    amor: `${porcentaje}%`,
    mensaje: porcentaje >= 70
      ? "Amor eterno ❤️"
      : "Hay que conocerse mejor 💗"
  };
}

console.log(ship("fredy", "adimir"));
