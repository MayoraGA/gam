(function () {
    'use strict'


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
        clave.classList.remove("is-invalid");


        if (usuario.value.trim() === "" && clave.value.trim() === "") {
            alert1.classList.add('invalid-feedback');
            alert1.textContent = "Por favor, ingrese su indicador";
            // usuario.classList.remove('d-none');
            usuario.classList.add('is-invalid');

            alert2.classList.add('invalid-feedback');
            alert2.textContent = "Por favor, ingrese su contraseña."
            // clave.classList.remove('d-none');
            clave.classList.add('is-invalid');
            return;

        }

        if (usuario.value.trim() !== '' && clave.value.trim() === "") {
            alert1.classList.remove('invalid-feedback');
            alert1.classList.add('valid-feedback');
            alert1.textContent = "¡Se ve bien!";
            usuario.classList.remove('is-invalid');
            usuario.classList.add('is-valid');

            alert2.classList.add('invalid-feedback');
            alert2.textContent = "Por favor, ingrese su contraseña."
            clave.classList.remove('d-none');
            clave.classList.add('is-invalid');
            return;

        }

        if (clave.value.trim() !== '' && usuario.value.trim() === "") {
            alert2.classList.remove('invalid-feedback');
            alert2.classList.add('valid-feedback');
            alert2.textContent = "¡Se ve bien!";
            // alert2.textContent = "Por favor, ingrese su nombre de clave";
            clave.classList.remove('is-invalid');
            clave.classList.add('is-valid');

            alert1.classList.remove('valid-feedback');
            alert1.classList.add('invalid-feedback');
            alert1.textContent = "Por favor, ingrese su indicador."
            usuario.classList.remove('is-valid');
            usuario.classList.add('is-invalid');
            return;

        }

        if (usuario.value.trim() !== "" && clave.value.trim() !== "") {
            alert1.classList.remove('invalid-feedback');
            alert1.classList.add('valid-feedback');
            alert1.textContent = "¡Se ve bien!";

            usuario.classList.remove('is-invalid');
            usuario.classList.add('is-valid');

            alert2.classList.remove('invalid-feedback');
            alert2.classList.add('valid-feedback');
            alert2.textContent = "¡Se ve bien!";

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
                        alert1.classList.remove('valid-feedback');
                        alert1.classList.add('invalid-feedback');
                        alert1.textContent = "Por favor, ingrese un indicador valido";


                        clave.classList.add('is-invalid');
                        alert2.classList.remove('valid-feedback');
                        alert2.classList.add('invalid-feedback');
                        alert2.textContent = "Por favor, ingrese una contraseña valida."
                        t2.textContent = "Por favor, ingrese una contraseña valida."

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
                .catch(err => {
                    usuario.classList.remove('is-invalid')
                    usuario.classList.remove('is-valid')
                    clave.classList.remove('is-invalid')
                    clave.classList.remove('is-valid')
                    console.error('Error:' + err);

                    Swal.fire({
                        title: 'Error',
                        text: 'Ocurrió un error inesperado ' + err + ' . Por favor, intente de nuevo.',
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