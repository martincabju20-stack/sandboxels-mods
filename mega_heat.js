elements.super_calentador = {
    color: "#ff0055",
    tool: function(pixel) {
        pixel.temp = 1e21; // Un trillón de grados (mil millones de billones)
    },
    category: "tools",
    desc: "Herramienta que calienta materiales a billones de grados instantáneamente.",
};

elements.fuego_cosmico = {
    color: ["#ffffff", "#00ffff", "#ff00ff"],
    behavior: behaviors.FIRE,
    temp: 1e21,
    tempHigh: 1e24,
    stateHigh: "plasma",
    category: "energy",
    burning: true,
    desc: "Fuego de escala cósmica que emite billones de grados de calor.",
};

elements.nucleo_infinito = {
    color: "#440044",
    behavior: behaviors.WALL,
    temp: 1e21,
    category: "solids",
    insulate: false,
    hard: 1,
    desc: "Un bloque indestructible que emite calor extremo constantemente.",
};
