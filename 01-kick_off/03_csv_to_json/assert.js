providers:  
module.exports = (output) => {
  try {
    const data = JSON.parse(output);
    const ana = data.find(d => d.nombre === "Ana" && Number(d.edad) === 30);
    const luis = data.find(d => d.nombre === "Luis" && Number(d.edad) === 25);
    const pass = Boolean(ana && luis);
    return { pass, score: pass ? 1 : 0, reason: pass ? "Coincide con CSV" : "Faltan registros" };
  } catch (e) {
    return { pass: false, score: 0, reason: "No es JSON parseable" };
  }
};