const SomarValores = () => {
    const pvalor = document.getElementById('primeiro-numero-input').value;
    const svalor = document.getElementById('segundo-numero-input').value;

 
    //o Number converte texto em numérico
    const somaValores = Number(pvalor) + Number(svalor);
    // const somaValores = pnumero.parseFloat() + snumero.parseFloat();

    console.log(`${somaValores}`);
}


const SubtrairValores = () => {
    const pvalor = document.getElementById('primeiro-numero-input').value;
    const svalor = document.getElementById('segundo-numero-input').value;

    const somaValores = Number(pvalor) - Number(svalor);

    console.log(`${somaValores}`);
}

const MultiplicarValores = () => {
    const pvalor = document.getElementById('primeiro-numero-input').value;
    const svalor = document.getElementById('segundo-numero-input').value;

    const somaValores = Number(pvalor) * Number(svalor);

    console.log(`${somaValores}`);
}

const DividirValores = () => {
    const pvalor = document.getElementById('primeiro-numero-input').value;
    const svalor = document.getElementById('segundo-numero-input').value;

    const somaValores = Number(pvalor) / Number(svalor);

      if (svalor === 0) {
    console.log("Não é possível dividir por zero.");
    return;
  }

    console.log(`${somaValores}`);
}

const RestoValores = () => {
    const pvalor = document.getElementById('primeiro-numero-input').value;
    const svalor = document.getElementById('segundo-numero-input').value;

    const somaValores = Number(pvalor) % Number(svalor);

    
      if (svalor === 0) {
    console.log("Não é possível dividir por zero.");
    return;
  }
  
    console.log(`${somaValores}`);
}