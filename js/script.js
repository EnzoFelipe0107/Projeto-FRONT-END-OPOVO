$(document).ready(function(){
    // Inicia a função do jQuery que garante que o código só será executado após o carregamento completo do DOM.
    $(".cast-carousel").owlCarousel({
        // Seleciona o elemento HTML com a classe 'cast-carousel' e aplica a funcionalidade do Owl Carousel.
        
        loop: true, 
        // Configuração principal: Permite que o carousel volte ao início após o último item (rolagem infinita).
        
        margin: 20, 
        // Define o espaço em pixels entre cada item do carousel.
        
        nav: true,  
        // Configuração principal: Habilita os botões de navegação (setas de Próximo/Anterior) por padrão, se não forem sobrescritos pelo 'responsive'.
        
        dots: true, 
        // Configuração principal: Habilita os indicadores de paginação (bolinhas) na parte inferior.
        
        responsive: {
            // Define configurações específicas do carousel com base na largura da viewport (Media Queries internas do plugin).
            
            // Mobile (0px e acima)
            0: {
                items: 3, // Mostra 3 itens visíveis simultaneamente na tela.
                nav: false // Desabilita as setas de navegação em telas pequenas para economizar espaço.
            },
            
            // Tablet (600px e acima)
            600: {
                items: 4, // Aumenta para 4 itens visíveis.
                nav: true // Habilita as setas para telas de tamanho médio.
            },
            
            // PC (1000px e acima)
            1000: {
                items: 6, // Aumenta para 6 itens visíveis em desktops.
                nav: true,
                loop: false // Sobrescreve a configuração principal, desativando o loop infinito em telas grandes (opcional para melhor performance ou UX em PC).
            }
        }
    });
});