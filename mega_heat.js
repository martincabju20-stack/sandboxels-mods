// 1. Herramienta para pintar calor extremo
elements.super_calentador = {
    color: ["#ff0000", "#ffff00", "#ffffff"],
    tool: function(pixel) {
        pixel.temp = 1e30; 
    },
    category: "tools",
    desc: "Herramienta que calienta materiales a trillones de grados al tocar.",
};

// 2. Fuego de escala cósmica
elements.fuego_cosmico = {
    color: ["#ffffff", "#00ffff", "#ff00ff"],
    behavior: behaviors.FIRE,
    temp: 1e30,
    tempHigh: 1e35,
    stateHigh: "plasma",
    category: "energy",
    burning: true,
    desc: "Fuego que emite temperaturas de escala universal.",
};

// 3. Bloque indestructible (Emisor de calor)
elements.nucleo_infinito = {
    color: "#440044",
    behavior: behaviors.WALL,
    temp: 1e30,
    category: "solids",
    insulate: false,
    hard: 1,
    desc: "Muro que nunca se destruye y emite calor masivo constantemente.",
};

// 4. Materia Solar (Polvo ultra caliente)
elements.materia_solar = {
    color: "#ffaa00",
    behavior: behaviors.POWDER,
    temp: 1e30,
    category: "energy",
    state: "gas",
    desc: "Polvo denso a temperaturas imposibles que funde todo a su paso.",
};
