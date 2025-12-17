var btn_calcular = document.getElementById("btn_calcular");
var txt_notas = document.getElementById("txt_notas");

btn_calcular.addEventListener("click", function () {

    let txt_notas = document.getElementById("txt_notas").value;

    let notas = txt_notas.split(",").map(Number);

    let aprobados = 0;
    let supletorio = 0;
    let reprobados = 0;
    let suma = 0;

    notas.forEach(function (nota) {

        suma += nota;

        if (nota >= 7 && nota <= 10) {
            aprobados++;
        } else if (nota >= 5 && nota <= 6) {
            supletorio++;
        } else if (nota >= 0 && nota <= 4) {
            reprobados++;
        }
    });

    let promedio = suma / notas.length;

    let estadoCurso = "";
    if (promedio >= 7) {
        estadoCurso = "APROBADO";
    } else {
        estadoCurso = "EN RIESGO";
    }

    document.getElementById("aprobados").innerHTML = "Aprobados: " + aprobados;
    document.getElementById("supletorio").innerHTML = "Supletorio: " + supletorio;
    document.getElementById("reprobados").innerHTML = "Reprobados: " + reprobados;
    document.getElementById("promedio").innerHTML = "Promedio: " + promedio;
    document.getElementById("estado").innerHTML = "Estado del curso: " + estadoCurso;


});

document.getElementById("btn_limpiar").addEventListener("click", function () {
    txt_notas.value = "";
    document.getElementById("aprobados").innerHTML = "Aprobados: ";
    document.getElementById("supletorio").innerHTML = "Supletorio: ";
    document.getElementById("reprobados").innerHTML = "Reprobados: ";
    document.getElementById("promedio").innerHTML = "Promedio: ";
    document.getElementById("estado").innerHTML = "Estado del curso: ";
});