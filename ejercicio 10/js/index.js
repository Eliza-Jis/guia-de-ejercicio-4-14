let usuario = prompt("Ingresa el usuario");
let contraseña = prompt("Ingresa la contraseña");

if (usuario === "admin" && contraseña === "1234") {
    console.log("Bienvenido");
} else {
    console.log("Credenciales incorrectas");
}