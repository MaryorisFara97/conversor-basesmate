function convertir(){

    let numero = document.getElementById("numero").value;
    let base = parseInt(document.getElementById("base").value);

    try{

        let decimal = parseInt(numero, base);

        if(isNaN(decimal)){
            throw "Error";
        }

        document.getElementById("resultado").innerHTML =
        `
        <p>Decimal: ${decimal}</p>
        <p>Binario: ${decimal.toString(2)}</p>
        <p>Octal: ${decimal.toString(8)}</p>
        <p>Hexadecimal: ${decimal.toString(16).toUpperCase()}</p>
        `;

    }catch(error){

        document.getElementById("resultado").innerHTML =
        "Número inválido para la base seleccionada";

    }
}