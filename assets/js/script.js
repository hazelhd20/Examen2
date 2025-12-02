new WOW({
    animateClass: 'animate__animated',
    offset: 100,
    mobile: true
}).init();

$(function () {
    $(".rslides").responsiveSlides({
        auto: true,
        nav: true,
        prevText: "\u2039",
        nextText: "\u203A"
    });

    const $btnSubir = $("#btn-subir");

    $(window).on("scroll", function () {
        if ($(this).scrollTop() > 300) {
            $btnSubir.addClass("mostrar");
        } else {
            $btnSubir.removeClass("mostrar");
        }
    });

    $btnSubir.on("click", function (event) {
        event.preventDefault();
        $("html, body").animate({ scrollTop: 0 }, 600);
    });
});

// abrir menu
$("#icono-menu").click(function () {
    $("#nav-menu").toggleClass('abrir-menu');
});

$(".btn-ancla").click(function () {
    $("#nav-menu").toggleClass('abrir-menu');
});

Fancybox.bind('[data-fancybox="gallery"]', {
    // Your custom options for a specific gallery
});

// Inicializar iconos del acordeón y configurar eventos
$(document).ready(function() {
    // Agregar fa-plus a los iconos del acordeón
    $(".acordeon-titulo i").addClass("fa-plus");
    
    // Hacer clickeable todo el informacion-item que tiene acordeón
    $(".informacion-item").each(function() {
        var $item = $(this);
        var $titulo = $item.find(".acordeon-titulo");
        var contenido = $titulo.next(".acordeon-contenido");
        
        // Solo configurar si tiene acordeón
        if ($titulo.length > 0 && contenido.length > 0) {
            $item.on("click", function(e) {
                // Evitar que se active si se hace click en el contenido expandido
                if ($(e.target).closest(".acordeon-contenido").length > 0) {
                    return;
                }
                
                var icono = $titulo.find("i");
                
                contenido.slideToggle(300, function() {
                    if (contenido.is(":visible")) {
                        icono.removeClass("fa-plus").addClass("fa-minus");
                    } else {
                        icono.removeClass("fa-minus").addClass("fa-plus");
                    }
                });
            });
        }
    });
});
