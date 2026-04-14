const txtNombre = document.getElementById('txtNombre');
const txtHabitacion = document.getElementById('txtHabitacion');
const txtCantidadDia = document.getElementById('txtCantidadDia');
const btnAgregar = document.getElementById('btnAgregar');
const detalleCliente = document.getElementById('detalleCliente');
const lblTotalC = document.getElementById('lblTotalC');
const lblTotalR = document.getElementById('lblTotalR');
const lblMasSoli = document.getElementById('lblMasSoli');
const mensaje = document.getElementById('mensaje');

let contador = 0;
let totalR = 0;
let simple = 0;
let doble = 0;
let suite = 0;

btnAgregar.addEventListener('click', agregarCliente);

function agregarCliente(){

    const nombre = txtNombre.value.trim();
    const tipo = txtHabitacion.value.trim();
    const diasA = txtCantidadDia.value.trim();

    if(nombre === '' || tipo === '' || diasA === ''){
        mensaje.textContent = "Por favor, complete todos los campos.";
        return;
    }

    const dias = parseInt(diasA);

    if(isNaN(dias) || dias <= 0){
        mensaje.textContent = "Dias no validos.";
        return;
    }

    mensaje.textContent = "";

    let tarifa = 0;

    if(tipo === "Simple"){
        tarifa = 80;
    } else if(tipo === "Doble"){
        tarifa = 100;
    } else if(tipo === "Suite"){
        tarifa = 150;
    }

    let subtotal = tarifa * dias;
    let isv = subtotal * 0.15;
    let total = subtotal + isv;

    contador++;
    totalR += total;

    if(tipo === "Simple"){
        simple++;
    } else if(tipo === "Doble"){
        doble++;
    } else if(tipo === "Suite"){
        suite++;
    }

    const fila = document.createElement('tr');

    fila.innerHTML = `
        <td>${contador}</td>
        <td>${nombre}</td>
        <td>${tipo}</td>
        <td>${dias}</td>
        <td>${tarifa}</td>
        <td>${subtotal.toFixed(2)}</td>
        <td>${isv.toFixed(2)}</td>
        <td>${total.toFixed(2)}</td>
    `;

    detalleCliente.appendChild(fila);

    lblTotalC.textContent = contador;
    lblTotalR.textContent = totalR.toFixed(2);
    
    let tipoMayor = "";
    
    if(simple > doble && simple > suite){
        tipoMayor = "Simple";
    } else if(doble > simple && doble > suite){
        tipoMayor = "Doble";
    } else if(suite > simple && suite > doble){
        tipoMayor = "Suite";
    } else if(simple === doble && simple > suite){
        tipoMayor = "Simple y Doble";
    } else if(simple === suite && simple > doble){
        tipoMayor = "Simple y Suite";
    } else if(doble === suite && doble > simple){
        tipoMayor = "Doble y Suite";
    } else{
        tipoMayor = "Todos iguales";
    }

    lblMasSoli.textContent = tipoMayor;

    limpiar();
}

function limpiar(){
    txtNombre.value = "";
    txtHabitacion.value = "";
    txtCantidadDia.value = "";
    txtNombre.focus();
}