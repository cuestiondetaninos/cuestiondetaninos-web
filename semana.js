// El vino de la semana: enseña el que tiene «semana» igual al lunes de esta semana (hora de Madrid).
// Si esta semana no hay ninguno, deja el más reciente que ya haya empezado.
(function () {
  var caja = document.getElementById("vino-semana");
  if (!caja) return;
  var hoy = new Date(new Date().toLocaleString("en-US", { timeZone: "Europe/Madrid" }));
  hoy.setHours(0, 0, 0, 0);
  function aFecha(s) { var p = s.split("-"); return new Date(+p[0], +p[1] - 1, +p[2]); }
  var elegido = null, mejor = null;
  Array.prototype.forEach.call(caja.querySelectorAll(".destacado"), function (a) {
    var inicio = aFecha(a.dataset.semana);
    if (inicio <= hoy && (!mejor || inicio > mejor)) { mejor = inicio; elegido = a; }
  });
  if (!elegido) return;
  elegido.hidden = false;
  caja.hidden = false;
})();
