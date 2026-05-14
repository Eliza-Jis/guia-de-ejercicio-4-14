let nota = Number(prompt("Ingresa la nota"));

if (nota >= 90 && nota <= 100) {
    console.log("Calificación A");
} else if (nota >= 80) {
    console.log("Calificación B");
} else if (nota >= 70) {
    console.log("Calificación C");
} else if (nota >= 60) {
    console.log("Calificación D");
} else {
    console.log("Calificación F");
}