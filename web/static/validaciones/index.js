// index.js

var lgform = document.getElementById('lgform');

lgform.addEventListener('submit', event => {
    // Valida con Bootstrap antes de enviar la solicitud
    if (!lgform.checkValidity()) {
        event.preventDefault();
        event.stopPropagation();
    } else {
        event.preventDefault();
        event.stopPropagation();

        const datos = event.target;
        const formulario = new FormData(datos);

        fetch(datos.action, {
            method: 'POST',
            body: formulario,
            headers: {
                'X-CSRFToken': getCookie('csrftoken')
            }
        })
            .then(res => res.json())
            .then(data => {
                if (data.exito) {
                    // Mensaje de éxito con SweetAlert2
                    Swal.fire({
                        title: '¡Éxito!',
                        text: '¡Inicio de sesión exitoso!',
                        icon: 'success',
                        timer: 2000,
                        timerProgressBar: true,
                        showConfirmButton: false
                    }).then(() => {
                        window.location.href = data.url;
                    });
                } else {
                    // Mensaje de error con SweetAlert2
                    Swal.fire({
                        title: 'Error de Autenticación',
                        text: data.mensage,
                        icon: 'error',
                        confirmButtonText: 'OK'
                    });
                }
            })
            .catch(error => {
                console.error('Error:', error);
                // Mensaje de error genérico con SweetAlert2
                Swal.fire({
                    title: 'Error',
                    text: 'Ocurrió un error inesperado. Por favor, intente de nuevo.',
                    icon: 'error',
                    confirmButtonText: 'Cerrar'
                });
            });
    }

    lgform.classList.add('is-invalidy');
});

// Función auxiliar para obtener el token CSRF
function getCookie(name) {
    let cookieValue = null;
    if (document.cookie && document.cookie !== '') {
        const cookies = document.cookie.split(';');
        for (let i = 0; i < cookies.length; i++) {
            const cookie = cookies[i].trim();
            if (cookie.startsWith(name + '=')) {
                cookieValue = decodeURIComponent(cookie.substring(name.length + 1));
                break;
            }
        }
    }
    return cookieValue;
}

const lgform = document.getElementById('lgform');

lgform.addEventListener('submit', event => {

    // if (!lgform.checkValidity()) {
    //     event.preventDefault();
    //     event.stopPropagation();
    // } else {
    event.preventDefault();
    event.stopPropagation();


    const usuario = document.getElementById('username').value;
    const clave = document.getElementById('password').value;
    const alerta = document.getElementById('alerta');

    alerta.textContent = "";
    alerta.classList.remove('alert-danger', 'alert-success', 'd-block');
    alerta.classList.add('d-none');

    if (usuario.trim() === "" || clave.trim() === "") {
        alerta.textContent = "Por favor, ingrese su nombre de usuario y contraseña.";
        alerta.classList.remove('d-none', 'alert-success');
        alerta.classList.add('alert-danger', 'd-block');
        return;
    }

    const datos = event.target;
    const formulario = new FormData(datos);

    fetch(datos.action, {
        method: 'POST',
        body: formulario,
        headers: {
            'X-CSRFToken': getCookie('csrftoken')
        }
    })
        .then(res => {
            if (!res.ok) {
                throw new Error('El servidor respondió con un error.');
            }

            return res.json();
        })
        .then(data => {
            if (data.exito) {
                // alerta.textContent = "¡Inicio de sesión exitoso!";
                // alerta.classList.remove('d-none', 'alert-danger');
                // alerta.classList.add('alert-success', 'd-block');
                // window.location.href = data.url;

                Swal.fire({
                    title: '¡Éxito!',
                    text: '¡Inicio de sesión exitoso!',
                    icon: 'success',
                    timer: 4000,
                    timerProgressBar: true,
                    showConfirmButton: false
                }).then(() => {
                    window.location.href = data.url;
                });

            } else {
                // alerta.textContent = data.mensage;
                // alerta.classList.remove('d-none', 'alert-success');
                // alerta.classList.add('alert-danger', 'd-block');
                Swal.fire({
                    title: 'Error de Autenticación',
                    text: data.mensage,
                    icon: 'error',
                    // confirmButtonText: 'OK'
                    showConfirmButton: false,
                    timer: 4000,
                    // showDenyButton: true,
                    // showCancelButton: true,
                });
            }
        })
        .catch(error => {

            console.error('Error:', error);
            // alerta.textContent = "Ocurrió un error. Por favor, intente de nuevo.";
            // alerta.classList.remove('d-none', 'alert-success');
            // alerta.classList.add('alert-danger', 'd-block');
            Swal.fire({
                title: 'Error',
                text: 'Ocurrió un error inesperado. Por favor, intente de nuevo.',
                icon: 'error',
                // confirmButtonText: 'Cerrar',
                showConfirmButton: false,
                timer: 4000,
                // showDenyButton: true,
                // showCancelButton: true,
            });
        });

    // }

    // lgform.classList.add('was-validated');
});

function getCookie(name) {
    let cookieValue = null;
    if (document.cookie && document.cookie !== '') {
        const cookies = document.cookie.split(';');
        for (let i = 0; i < cookies.length; i++) {
            const cookie = cookies[i].trim();
            if (cookie.startsWith(name + '=')) {
                cookieValue = decodeURIComponent(cookie.substring(name.length + 1));
                break;
            }
        }
    }
    return cookieValue;
}

/**
 * codigo compleo de autenticación
 */

(function () {
    'use strict' // Usa el modo estricto para evitar errores comunes


    const form = document.getElementById('frm');
    const usuario = document.getElementById('username');
    const clave = document.getElementById('password');
    const alert1 = document.getElementById('alert1');
    const alert2 = document.getElementById('alert2');

    form.addEventListener('submit', event => {
        event.preventDefault();
        event.stopPropagation();


        alert1.textContent = '';
        alert2.textContent = "";

        usuario.classList.remove('is-invalid');
        // usuario.classList.add("d-none");

        clave.classList.remove("is-invalid");
        // clave.classList.add("d-none");

        console.log('usuario: ' + usuario.value)
        console.log('clave: ' + clave.value)


        if (usuario.value.trim() === "" && clave.value.trim() === "") {
            alert1.textContent = "Por favor, ingrese su nombre de usuario";
            // console.log(alert1)
            usuario.classList.remove('d-none');
            usuario.classList.add('is-invalid');

            alert2.textContent = "Por favor, ingrese su contraseña."
            // console.log(alert2)
            clave.classList.remove('d-none');
            clave.classList.add('is-invalid');
            return;

        }

        if (usuario.value.trim() !== '' && clave.value.trim() === "") {
            alert1.textContent = "Por favor, ingrese su nombre de usuario";
            // console.log(alert1)
            usuario.classList.remove('is-invalid');
            usuario.classList.add('is-valid');

            alert2.textContent = "Por favor, ingrese su contraseña."
            // console.log(alert2)
            clave.classList.remove('d-none');
            clave.classList.add('is-invalid');
            return;

        }

        if (clave.value.trim() !== '' && usuario.value.trim() === "") {
            alert2.textContent = "Por favor, ingrese su nombre de clave";
            // console.log(alert1)
            clave.classList.remove('is-invalid');
            clave.classList.add('is-valid');

            alert1.textContent = "Por favor, ingrese su nombre."
            // console.log(alert2)
            usuario.classList.remove('is-valid');
            usuario.classList.add('is-invalid');
            return;

        }

        if (usuario.value.trim() !== "" && clave.value.trim() !== "") {
            usuario.classList.remove('is-invalid');
            usuario.classList.add('is-valid');
            clave.classList.remove('is-invalid');
            clave.classList.add('is-valid');

            const datos = event.target;
            const formulario = new FormData(datos);

            fetch(datos.action, {
                method: 'POST',
                body: formulario,
                headers: {
                    'X-CSRFToken': getCookie('csrftoken')
                }
            })
                .then(res => res.json())
                .then(data => {
                    if (data.exito) {
                        // Mensaje de éxito con SweetAlert2
                        Swal.fire({
                            title: '¡Éxito!',
                            text: '¡Inicio de sesión exitoso!',
                            icon: 'success',
                            timer: 4000,
                            timerProgressBar: true,
                            showConfirmButton: false
                        }).then(() => {
                            window.location.href = data.url;
                        });
                    } else {

                        usuario.classList.add('is-invalid');
                        clave.classList.add('is-invalid');


                        // Mensaje de error con SweetAlert2
                        Swal.fire({
                            title: 'Error de Autenticación',
                            text: data.mensage,
                            icon: 'error',
                            // confirmButtonText: 'OK'
                            showConfirmButton: false,
                            timer: 4000,

                        });
                    }
                })
                .catch(error => {
                    console.error('Error:', error);
                    // Mensaje de error genérico con SweetAlert2
                    Swal.fire({
                        title: 'Error',
                        text: 'Ocurrió un error inesperado. Por favor, intente de nuevo.',
                        icon: 'error',
                        confirmButtonText: 'Cerrar'
                    });
                });

        }



    });


})();


// Función auxiliar para obtener el token CSRF
function getCookie(name) {
    let cookieValue = null;
    if (document.cookie && document.cookie !== '') {
        const cookies = document.cookie.split(';');
        for (let i = 0; i < cookies.length; i++) {
            const cookie = cookies[i].trim();
            if (cookie.startsWith(name + '=')) {
                cookieValue = decodeURIComponent(cookie.substring(name.length + 1));
                break;
            }
        }
    }
    return cookieValue;
}

