const formulario = document.querySelector('#formulario');

const listaIP = [
    {
        input: document.querySelector('#nombre'),
        patron: /^[a-zA-ZÀ-ÿ\s]{3,20}$/
    },
    {
        input: document.querySelector('#apellidos'),
        patron: /^[a-zA-ZÀ-ÿ\s]{3,40}$/
    },
    {
        input: document.querySelector('#email'),
        patron: /^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+$/
    },
    {
        input: document.querySelector('#telefono'),
        patron: /^\d{7,14}$/
    },
    {
        input: document.querySelector('#edadd'),
        patron: /^(1[2-9]|[2-9][0-9]|100)$/
    }
];

// passamos el objeto que tiene el input y su patron, para ver si cumple la verificacion o no.
const validarInput = (input, patron) => {
    const isValid = patron.test(input.value);
    const label = document.querySelector(`label[for="${input.id}"]`);

    if (isValid) {
        input.classList.remove('error');
        input.style.border = "2px solid green"
    } else {
        input.classList.add('error');
    }
    return isValid;
};

formulario.addEventListener('submit', (e) => {
    e.preventDefault();

    let formularioValido = true;

    listaIP.forEach(obj => {
        if (!validarInput(obj.input, obj.patron)) {
            formularioValido = false;
        }
    });

});