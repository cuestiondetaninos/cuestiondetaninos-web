// Aviso de mayoría de edad: se muestra una vez y se recuerda en este navegador.
(function () {
  var aviso = document.getElementById("aviso-edad");
  if (!aviso) return;
  var CLAVE = "cdt-mayor-de-edad";
  var recordado = false;
  try { recordado = localStorage.getItem(CLAVE) === "si"; } catch (e) {}
  if (!recordado) aviso.hidden = false;

  document.getElementById("edad-si").addEventListener("click", function () {
    try { localStorage.setItem(CLAVE, "si"); } catch (e) {}
    aviso.hidden = true;
  });
  document.getElementById("edad-no").addEventListener("click", function () {
    aviso.querySelector(".caja").innerHTML =
      "<h2>Vuelve cuando cumplas 18</h2><p>Esta web habla de vino y solo es para mayores de edad.</p>";
  });
})();
