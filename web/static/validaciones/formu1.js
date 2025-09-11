// (() => {
//     'use strict'

//     const form = document.querySelector('.needs-validation')

//     console.warn(form);

//     form.addEventListener('submit', event => {


//         if (!form.checkValidity()) {
//             event.preventDefault();
//             event.stopPropagation();
//             console.error('Form: ',form)
//             console.error('Valor: ', this.value)
//             console.error('Name: ', this.name)
//         }
//         event.preventDefault();
//         event.stopPropagation();
//         console.warn(this)
//         console.warn('Valor: ', this.value)
//         console.warn('Name: ', this.name)
//         form.classList.add('was-validated')
//     }, false);


// Confirmación de correo
// const emcoonfir = document.getElementById('confirmEmail');
// console.log(emcoonfir)
// emcoonfir.addEventListener('input', function (event) {
//     cos
//     console.log(this)
//     if (this.value !== document.getElementById('email').value) {
//         console.log
//         this.setCustomValidity('Los correos no coinciden nada.');
//     } else {
//         console.log('Else: ', this)
//         this.setCustomValidity('');
//     }
// });
// })()


// Example starter JavaScript for disabling form submissions if there are invalid fields
// (function () {
//     'use strict'

    // Obtener todos los formularios a los que queremos aplicar estilos de validación de Bootstrap personalizados
    // var forms = document.querySelectorAll('.needs-validation')

    // Bucle sobre ellas y evitar la presentación
//     Array.prototype.slice.call(forms)
//         .forEach(function (form) {
//             console.log(forms)
//             form.addEventListener('submit', function (event) {
//                 if (!form.checkValidity()) {
//                     event.preventDefault()
//                     event.stopPropagation()
//                 }

//                 form.classList.add('was-validated')
//             }, false)
//         })
// })()

