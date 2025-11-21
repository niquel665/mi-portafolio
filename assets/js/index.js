//espera a que el dom este listo
$(document).ready(function () {
    const $formulario = $('#form-contacto');
    const $mensajeValidacion = $('#mensaje-validacion');

    $formulario.on('submit', function (event) {
        event.preventDefault();

        //  tomavalores de formulario
        const nombre = $.trim($('#nombre').val());
        const correo = $.trim($('#correo').val());
        const mensaje = $.trim($('#mensaje').val());

        // Validacion y mensaje de errror
        if (!nombre || !correo || !mensaje) {
            $mensajeValidacion
                .text('Por favor completa nombre, correo y mensaje 🙏')
                .removeClass('alert-success d-none')
                .addClass('alert-danger');
            return;
        }

        // Mensaje de exito
        $mensajeValidacion
            .text('¡Gracias! Te contactaré a la brevedad 😊')
            .removeClass('alert-danger d-none')
            .addClass('alert-success');
    });

     // evento llamado cuando se hace clic en la etiqueta a del menu
    $("a").on("click", function (event) {
     //Hace referencia al hashtag # de la URL HREF
    let hash = this.hash;

    $("html, body").animate(
    {
    scrollTop: $(hash).offset().top,},
    1000,
    function () {window.location.hash = hash;
     }
    );
    });


});
