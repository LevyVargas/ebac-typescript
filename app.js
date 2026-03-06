var calcularEdad = function (fechaDeNacimiento) {
    var hoy = new Date();
    var fechaNacimiento = new Date(fechaDeNacimiento);
    var edad = hoy.getFullYear() - fechaNacimiento.getFullYear();
    var diferenciaMeses = hoy.getMonth() - fechaNacimiento.getMonth();
    if (diferenciaMeses < 0 || (diferenciaMeses === 0 && hoy.getDate() < fechaNacimiento.getDate())) {
        edad--;
    }
    return edad;
};
console.log(calcularEdad("1997-12-06"));
