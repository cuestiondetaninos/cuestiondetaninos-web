// Buscador de vinos de la portada: filtra las tarjetas mientras se escribe.
(function () {
  var lista = document.getElementById("lista-vinos");
  if (!lista) return;
  var tarjetas = Array.prototype.slice.call(lista.querySelectorAll(".tarjeta"));
  var caja = document.getElementById("buscador");
  var busqueda = document.getElementById("busqueda");
  var fTipo = document.getElementById("filtro-tipo");
  var fRegion = document.getElementById("filtro-region");
  var fPrecio = document.getElementById("filtro-precio");
  var limpiar = document.getElementById("limpiar");
  var contador = document.getElementById("contador");
  var sinResultados = document.getElementById("sin-resultados");

  // Sin tildes, mayúsculas ni signos, para que «suane» encuentre «Suañé» y «xarello» a «xarel·lo».
  function normal(t) {
    return (t || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
      .replace(/[·'’.]/g, "").replace(/[^a-z0-9]+/g, " ").trim();
  }

  // Las opciones de tipo y región salen de los vinos que hay.
  function rellenar(select, campo) {
    var vistos = {};
    tarjetas.forEach(function (t) { var v = t.dataset[campo]; if (v) vistos[v] = true; });
    Object.keys(vistos).sort(function (a, b) { return a.localeCompare(b, "es"); }).forEach(function (v) {
      var o = document.createElement("option");
      o.value = v; o.textContent = v;
      select.appendChild(o);
    });
  }
  rellenar(fTipo, "tipo");
  rellenar(fRegion, "region");
  tarjetas.forEach(function (t) { t._texto = normal(t.dataset.texto); });

  // Lee ?q= de la dirección, para poder enlazar una búsqueda.
  var params = new URLSearchParams(location.search);
  if (params.get("q")) busqueda.value = params.get("q");

  function filtrar() {
    var palabras = normal(busqueda.value).split(/\s+/).filter(Boolean);
    var tipo = fTipo.value, region = fRegion.value, rango = fPrecio.value;
    var min = 0, max = Infinity;
    if (rango) { var p = rango.split("-"); min = parseFloat(p[0]) || 0; max = p[1] ? parseFloat(p[1]) : Infinity; }
    var visibles = 0;
    tarjetas.forEach(function (t) {
      var precio = parseFloat(t.dataset.precio);
      var ok = palabras.every(function (w) { return t._texto.indexOf(w) !== -1; }) &&
        (!tipo || t.dataset.tipo === tipo) &&
        (!region || t.dataset.region === region) &&
        (!rango || (precio >= min && precio < max));
      t.hidden = !ok;
      if (ok) visibles++;
    });
    var hayFiltro = palabras.length || tipo || region || rango;
    limpiar.hidden = !hayFiltro;
    sinResultados.hidden = visibles > 0;
    contador.textContent = hayFiltro
      ? visibles + (visibles === 1 ? " vino encontrado" : " vinos encontrados") + " de " + tarjetas.length
      : tarjetas.length + (tarjetas.length === 1 ? " vino en la web" : " vinos en la web");
  }

  [busqueda, fTipo, fRegion, fPrecio].forEach(function (el) {
    el.addEventListener(el === busqueda ? "input" : "change", filtrar);
  });
  limpiar.addEventListener("click", function () {
    busqueda.value = ""; fTipo.value = ""; fRegion.value = ""; fPrecio.value = "";
    filtrar(); busqueda.focus();
  });

  caja.hidden = false;
  filtrar();
})();
