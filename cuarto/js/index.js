let a = Number(prompt("Ingresa el primer número"));
let b = Number(prompt("Ingresa el segundo número"));

if (a > b) {
    console.log(a + " es mayor");
} else if (b > a) {
    console.log(b + " es mayor");
} else {
    console.log("Los números son iguales");
}