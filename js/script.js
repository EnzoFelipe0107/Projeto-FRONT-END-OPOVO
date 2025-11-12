$(document).ready(function(){
    $(".cast-carousel").owlCarousel({
        loop: true,
        margin: 20, // Espaço entre os itens
        nav: true,  // Habilita as setas de navegação
        dots: true, // Habilita as bolinhas de paginação
        responsive: {
            // Mobile (0px e acima)
            0: {
                items: 3, // Mostra 3 itens no mobile
                nav: false // Sem setas no mobile para poupar espaço
            },
            // Tablet (600px e acima)
            600: {
                items: 4, // Mostra 4 itens no tablet
                nav: true // Habilita setas no tablet
            },
            // PC (1000px e acima)
            1000: {
                items: 6, // Mostra 6 itens no PC
                nav: true,
                loop: false // Loop opcional no PC
            }
        }
    });
});