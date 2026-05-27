function validar(a,b){
    return a !== "" && b !== "";
}

function fuerza(){
    let m=parseFloat(document.getElementById("m1").value);
    let a=parseFloat(document.getElementById("a1").value);

    if(isNaN(m)||isNaN(a)){alert("Ingrese datos"); return;}

    document.getElementById("r1").innerHTML="Resultado: "+(m*a)+" N";
}

function velocidad(){
    let d=parseFloat(document.getElementById("d2").value);
    let t=parseFloat(document.getElementById("t2").value);

    if(isNaN(d)||isNaN(t)||t==0){alert("Datos inválidos"); return;}

    document.getElementById("r2").innerHTML="Resultado: "+(d/t)+" m/s";
}

function aceleracion(){
    let v=parseFloat(document.getElementById("v3").value);
    let t=parseFloat(document.getElementById("t3").value);

    if(isNaN(v)||isNaN(t)||t==0){alert("Datos inválidos"); return;}

    document.getElementById("r3").innerHTML="Resultado: "+(v/t)+" m/s²";
}

function trabajo(){
    let f=parseFloat(document.getElementById("f4").value);
    let d=parseFloat(document.getElementById("d4").value);

    if(isNaN(f)||isNaN(d)){alert("Ingrese datos"); return;}

    document.getElementById("r4").innerHTML="Resultado: "+(f*d)+" J";
}

function potencia(){
    let t=parseFloat(document.getElementById("tr5").value);
    let ti=parseFloat(document.getElementById("ti5").value);

    if(isNaN(t)||isNaN(ti)||ti==0){alert("Datos inválidos"); return;}

    document.getElementById("r5").innerHTML="Resultado: "+(t/ti)+" W";
}

function densidad(){
    let m=parseFloat(document.getElementById("m6").value);
    let v=parseFloat(document.getElementById("v6").value);

    if(isNaN(m)||isNaN(v)||v==0){alert("Datos inválidos"); return;}

    document.getElementById("r6").innerHTML="Resultado: "+(m/v)+" kg/m³";
}

function presion(){
    let f=parseFloat(document.getElementById("f7").value);
    let a=parseFloat(document.getElementById("a7").value);

    if(isNaN(f)||isNaN(a)||a==0){alert("Datos inválidos"); return;}

    document.getElementById("r7").innerHTML="Resultado: "+(f/a)+" Pa";
}

function energiaCinetica(){
    let m=parseFloat(document.getElementById("m8").value);
    let v=parseFloat(document.getElementById("v8").value);

    if(isNaN(m)||isNaN(v)){alert("Ingrese datos"); return;}

    document.getElementById("r8").innerHTML="Resultado: "+(0.5*m*v*v)+" J";
}

function energiaPotencial(){
    let m=parseFloat(document.getElementById("m9").value);
    let h=parseFloat(document.getElementById("h9").value);

    if(isNaN(m)||isNaN(h)){alert("Ingrese datos"); return;}

    document.getElementById("r9").innerHTML="Resultado: "+(m*9.8*h)+" J";
}

function movimiento(){
    let m=parseFloat(document.getElementById("m10").value);
    let v=parseFloat(document.getElementById("v10").value);

    if(isNaN(m)||isNaN(v)){alert("Ingrese datos"); return;}

    document.getElementById("r10").innerHTML="Resultado: "+(m*v)+" kg·m/s";
}