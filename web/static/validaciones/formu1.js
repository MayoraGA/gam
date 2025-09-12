// (() => {

//     'use strict'

//     const form = document.querySelector('.needs-validation')

//     console.warn(form);

//     form.addEventListener('submit', event => {


//         if (!form.checkValidity()) {
//             event.preventDefault();
//             event.stopPropagation();
//             console.error('Form: ', form)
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


//     // Confirmación de correo
//     const emcoonfir = document.getElementById('confirmEmail');
//     console.log(emcoonfir)
//     emcoonfir.addEventListener('input', function (event) {
//         cos
//         console.log(this)
//         if (this.value !== document.getElementById('email').value) {
//             console.log
//             this.setCustomValidity('Los correos no coinciden nada.');
//         } else {
//             console.log('Else: ', this)
//             this.setCustomValidity('');
//         }
//     });
// })()





// Example starter JavaScript for disabling form submissions if there are invalid fields


// (function () {
//     'use strict'

//     // Obtener todos los formularios a los que queremos aplicar estilos de validación de Bootstrap personalizados
//     var forms = document.querySelectorAll('.needs-validation')

//     // Bucle sobre ellas y evitar la presentación
//     Array.prototype.slice.call(forms)
//         .forEach(function (form) {
//             console.log(forms)
//             form.addEventListener('submit', function (event) {
//                 console.log('event: ', event)
//                 console.log('event.target: ', event.target)
//                 if (!form.checkValidity()) {
//                     event.preventDefault()
//                     event.stopPropagation()
//                 }

//                 form.classList.add('was-validated')
//             }, false)
//         })
// })()

// Habilita la validación para todos los formularios con la clase 'needs-validation'
(function () {
    'use strict' // Usa el modo estricto para evitar errores comunes

    // Selecciona todos los formularios que necesitan validación
    const forms = document.querySelectorAll('.needs-validation')

    // Informa que formularios necesitan validación
    console.warn("Forms: ", forms);

    // Recorre cada formulario
    Array.from(forms).forEach(form => {

        // Indica
        console.error("form: ", form);

        form.addEventListener('submit', event => {
            console.info('Event: ', event);

            // Si el formulario no es válido (con los atributos 'required', 'minlength', etc.)
            if (!form.checkValidity()) {
                event.preventDefault() // Detiene el envío del formulario
                event.stopPropagation() // Evita que el evento se propague a otros elementos
            }


            const countrySelect = document.getElementById('country2');
            const provinceInput = document.getElementById('province');
            const provinceField = document.getElementById('province-field');

            countrySelect.addEventListener('change', function () {
                if (this.value === 'ES') {
                    provinceField.style.display = 'block';
                    provinceInput.setAttribute('required', 'required');
                } else {
                    provinceField.style.display = 'none';
                    provinceInput.removeAttribute('required');
                    provinceInput.value = '';
                    provinceInput.setCustomValidity('');
                }
            });
            
            // Agrega la clase 'was-validated' para mostrar los mensajes de feedback de Bootstrap
            form.classList.add('was-validated')
        }, false)
    })
})()