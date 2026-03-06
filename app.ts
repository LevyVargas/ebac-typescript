const calcularEdad = (fechaDeNacimiento: string): number => {
    const hoy: Date = new Date();
    const fechaNacimiento: Date = new Date(fechaDeNacimiento);
    let edad: number = hoy.getFullYear() - fechaNacimiento.getFullYear();
    const diferenciaMeses: number = hoy.getMonth() - fechaNacimiento.getMonth();

    if (diferenciaMeses < 0 || (diferenciaMeses === 0 && hoy.getDate() < fechaNacimiento.getDate())) {
        edad--;
    }
    return edad;
};

console.log(calcularEdad("1997-12-06"));
