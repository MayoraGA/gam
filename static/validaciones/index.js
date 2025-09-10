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

// const lgform = document.getElementById('lgform');

// lgform.addEventListener('submit', event => {

//     if (!lgform.checkValidity()) {
//         event.preventDefault();
//         event.stopPropagation();
//     } else {
//         event.preventDefault();
//         event.stopPropagation();


//         // const usuario = document.getElementById('username').value;
//         // const clave = document.getElementById('password').value;
//         // const alerta = document.getElementById('alerta');

//         // alerta.textContent = "";
//         // alerta.classList.remove('alert-danger', 'alert-success', 'd-block');
//         // alerta.classList.add('d-none');

//         // if (usuario.trim() === "" || clave.trim() === "") {
//         //     alerta.textContent = "Por favor, ingrese su nombre de usuario y contraseña.";
//         //     alerta.classList.remove('d-none', 'alert-success');
//         //     alerta.classList.add('alert-danger', 'd-block');
//         //     return;
//         // }

//         const datos = event.target;
//         const formulario = new FormData(datos);

//         fetch(datos.action, {
//             method: 'POST',
//             body: formulario,
//             headers: {
//                 'X-CSRFToken': getCookie('csrftoken')
//             }
//         })
//             .then(res => {
//                 if (!res.ok) {
//                     throw new Error('El servidor respondió con un error.');
//                 }

//                 return res.json();
//             })
//             .then(data => {
//                 if (data.exito) {
//                     // alerta.textContent = "¡Inicio de sesión exitoso!";
//                     // alerta.classList.remove('d-none', 'alert-danger');
//                     // alerta.classList.add('alert-success', 'd-block');
//                     // window.location.href = data.url;

//                     Swal.fire({
//                         title: '¡Éxito!',
//                         text: '¡Inicio de sesión exitoso!',
//                         icon: 'success',
//                         timer: 4000,
//                         timerProgressBar: true,
//                         showConfirmButton: false
//                     }).then(() => {
//                         window.location.href = data.url;
//                     });

//                 } else {
//                     // alerta.textContent = data.mensage;
//                     // alerta.classList.remove('d-none', 'alert-success');
//                     // alerta.classList.add('alert-danger', 'd-block');
//                     Swal.fire({
//                         title: 'Error de Autenticación',
//                         text: data.mensage,
//                         icon: 'error',
//                         // confirmButtonText: 'OK'
//                         showConfirmButton: false,
//                         timer: 4000,
//                         // showDenyButton: true,
//                         // showCancelButton: true,
//                     });
//                 }
//             })
//             .catch(error => {

//                 console.error('Error:', error);
//                 // alerta.textContent = "Ocurrió un error. Por favor, intente de nuevo.";
//                 // alerta.classList.remove('d-none', 'alert-success');
//                 // alerta.classList.add('alert-danger', 'd-block');
//                 Swal.fire({
//                     title: 'Error',
//                     text: 'Ocurrió un error inesperado. Por favor, intente de nuevo.',
//                     icon: 'error',
//                     // confirmButtonText: 'Cerrar',
//                     showConfirmButton: false,
//                     timer: 4000,
//                     // showDenyButton: true,
//                     // showCancelButton: true,
//                 });
//             });

//     }

//     lgform.classList.add('was-validated');
// });

// function getCookie(name) {
//     let cookieValue = null;
//     if (document.cookie && document.cookie !== '') {
//         const cookies = document.cookie.split(';');
//         for (let i = 0; i < cookies.length; i++) {
//             const cookie = cookies[i].trim();
//             if (cookie.startsWith(name + '=')) {
//                 cookieValue = decodeURIComponent(cookie.substring(name.length + 1));
//                 break;
//             }
//         }
//     }
//     return cookieValue;
// }



