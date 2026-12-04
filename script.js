/**
 * Bien Vivir Paisagismo - Script Oficial
 * Empreendedora: Paula | Rua Carlos Sampaio, 57 B - Centro, Rio de Janeiro
 * WhatsApp Oficial: (21) 99958-4451 | E-mail: bemviverpaisagismo@gmail.com
 */

// ==========================================================================
// 1. Dicionário de Tradução Integral (Português & Espanhol)
// ==========================================================================
const TRANSLATIONS = {
    pt: {
        accessibility_label: "Tamanho do texto:",
        nav_home: "Início",
        nav_about: "Quem Somos",
        nav_services: "Serviços",
        nav_shop: "Loja",
        nav_contact: "Contato",
        btn_consultor: "Falar com a Consultora",
        
        // Início / Hero
        hero_slogan: "\"Você sonha, nós realizamos\"",
        hero_tag: "Consultoria de Plantas & Paisagismo Carioca",
        hero_title: "Cuidamos de plantas e de pessoas",
        hero_subtitle: "Transforme seu ambiente com acolhimento, técnica e sensibilidade. Ajudamos você a cultivar seu refúgio verde no Rio de Janeiro de acordo com a sua realidade, rotina e orçamento.",
        hero_btn_quiz: "Descubra seu Verde",
        hero_btn_services: "Nossos Serviços",

        // Ideologia / Diferenciais
        diferenciais_tag: "Nossa Ideologia",
        diferenciais_title: "Por que escolher a Bien Vivir?",
        diferenciais_desc: "Acreditamos que todos podem cultivar plantas em pequenos ou grandes espaços. Nosso trabalho une conhecimento botânico, escuta ativa e carinho.",
        dif_card1_title: "Consultoria Transparente & Ética",
        dif_card1_text: "Diagnóstico honesto e orientações sem enrolação. Indicamos exatamente o que suas plantas precisam para viver bem.",
        dif_card2_title: "Projetos Personalizados",
        dif_card2_text: "Cada casa e empresa tem sua luz e ventilação. Criamos soluções sob medida para varandas, salas e fachadas.",
        dif_card3_title: "Plantas, Vasos & Quadros Vivos",
        dif_card3_text: "Seleção de espécies selecionadas adaptadas ao Rio, vasos decorativos, substratos e arte viva para compor seu ambiente.",
        dif_card4_title: "Conhecimento Técnico & Prático",
        dif_card4_text: "Formação botânica contínua aliada à experiência de campo para garantir saúde foliar e raízes fortes.",
        dif_card5_title: "Atendimento Humanizado",
        dif_card5_text: "Acolhimento com escuta atenciosa. Ensinamos você a cuidar e também cuidamos das suas plantas por você.",

        // Depoimentos
        test_tag: "Depoimentos",
        test_title: "O que nossos clientes dizem",
        test_desc: "A experiência de quem transformou seus espaços no Rio de Janeiro com a consultoria de Paula e da Bien Vivir.",
        test_card1_text: "\"A Paula tem uma sensibilidade ímpar. Ela entendeu exatamente a luz da minha varanda na Cruz Vermelha e me orientou sobre as regas certas. Minhas plantas nunca estiveram tão viçosas!\"",
        test_card1_name: "Ana Paula Ribeiro",
        test_card1_loc: "Centro • Varanda Residencial",
        test_card2_text: "\"O serviço de Babá de Plantas salvou meu jardim quando viajei por 20 dias a trabalho. Voltei e encontrei todas adubadas e impecáveis. Confiança total!\"",
        test_card2_name: "Marcelo Silveira",
        test_card2_loc: "Glória • Babá de Plantas",
        test_card3_text: "\"Fizemos a instalação do quadro vivo na recepção da nossa clínica. O ambiente ficou acolhedor e os pacientes sempre elogiam o frescor da entrada.\"",
        test_card3_name: "Camila Lins",
        test_card3_loc: "Lapa • Paisagismo Corporativo",

        // Quem Somos
        about_tag: "Nossa Trajetória",
        about_title: "Quem Somos & A História de Paula",
        about_lead: "A Bien Vivir Paisagismo nasceu de uma história de superação, transformação pessoal e conexão profunda com as plantas.",
        about_p1: "Antes de empreender, <strong>Paula</strong> atuava como assistente social no regime CLT. Sua relação mais intensa com a botânica surgiu em um período de grande dor após a perda de seu pai. Ao lado de sua irmã, começou a adquirir plantas e encontrou no cultivo e no artesanato um refúgio acolhedor para superar um quadro severo de exaustão e reconstruir seu propósito de vida.",
        about_p2: "Formada em <strong>Serviço Social</strong>, Paula transformou essa escuta generosa em vocação profissional. Começou com uma pequena estrutura em Cabo Frio até estruturar a loja física na <strong>Rua Carlos Sampaio, 57 B, no Centro do Rio de Janeiro</strong>.",
        about_p3: "Com formação especializada em paisagismo e qualificação contínua, a Bien Vivir une a técnica botânica à sensibilidade humana: <em>vender e cuidar de plantas, mas cuidando também das pessoas.</em>",
        badge_loc: "Centro • Cruz Vermelha",
        badge_human: "Atendimento Acolhedor",
        badge_bio: "Amor à Natureza",
        about_quote: "\"Um cacto tem espinhos e, ainda assim, floresce. O inverno nunca falha em se tornar Primavera.\" 🌵🌸",
        ideology_miss_lbl: "Missão",
        ideology_miss_txt: "Oferecer experiências diferenciadas que transformam ambientes e promovem o bem-estar e a biofilia através do paisagismo humanizado.",
        ideology_vis_lbl: "Visão",
        ideology_vis_txt: "Tornar-se referência nacional e internacional em paisagismo humanizado e consultoria botânica com propósito.",
        ideology_val_lbl: "Valores",
        ideology_val_txt: "Ética, Transparência, Comprometimento, Respeito, Dedicação, Paixão pelas Plantas, Humanização e Acolhimento.",

        // Serviços
        servicos_tag: "Portfólio Estratégico",
        servicos_title: "Nossos Serviços de Paisagismo & Cuidados",
        servicos_desc: "\"Eu ensino você a cuidar das suas plantas — e também cuido delas para você.\"",
        srv_badge_consult: "Consultoria Botânica",
        srv1_title: "Consultoria de Plantas & Cuidados",
        srv1_desc: "Diagnóstico botânico presencial ou online, análise de iluminação, ventilação e elaboração de um plano personalizado de cuidados para seu espaço.",
        srv_badge_var: "Residencial",
        srv2_title: "Varandas & Sacadas Cariocas",
        srv2_desc: "Projetos sob medida para varandas pequenas e médias, escolhendo vasos e espécies que resistem ao calor, vento e sol do Rio de Janeiro.",
        srv_badge_corp: "Empresarial",
        srv3_title: "Paisagismo Corporativo & Comercial",
        srv3_desc: "Biofilia aplicada a escritórios, clínicas, hotéis e lojas no Centro e Zona Sul para purificar o ar, reduzir o estresse e valorizar a marca.",
        srv_badge_vert: "Muros & Arte",
        srv4_title: "Jardins Verticais & Quadros Vivos",
        srv4_desc: "Paredes verdes exuberantes e quadros botânicos vivos em madeira de reflorestamento, trazendo a natureza para ambientes internos sem ocupar piso.",
        srv_badge_care: "Cuidados Especiais",
        srv5_title: "Manutenção & \"Babá de Plantas\"",
        srv5_desc: "Poda, adubação, transplante de vasos e o serviço exclusivo de cuidar com carinho das suas plantas na sua casa enquanto você viaja.",
        srv_cta: "Solicitar Atendimento →",

        // Loja & Catálogo Digital
        loja_tag: "Catálogo Digital & Loja Física",
        loja_title: "Plantas Selecionadas & Quadros Vivos",
        loja_desc: "Peça seu catálogo atualizado pelo WhatsApp. Enviamos fotos reais das mudas, opções de vasos e links seguros para pagamento via PIX ou cartão!",
        cat_badge: "📲 Atendimento & Pagamento Fácil",
        cat_banner_title: "Quer receber nosso catálogo completo no WhatsApp?",
        cat_banner_desc: "Receba fotos das plantas disponíveis na semana, tire dúvidas botânicas direto com a Paula e finalize seu pedido com link de pagamento ou chave PIX.",
        cat_btn_request: "💬 Pedir Catálogo com Link de Pagamento",
        filter_all: "Todos os Destaques",
        filter_frames: "Quadros Vivos",
        filter_tropical: "Plantas Tropicais",
        filter_succulents: "Suculentas & Cactos",
        filter_pots: "Vasos & Substratos",
        loja_cta_text: "Procura uma espécie específica ou deseja entrega agendada no Rio de Janeiro?",
        loja_cta_btn: "Combinar Pedido no WhatsApp",
        btn_consult_prod: "Pedir pelo WhatsApp",

        // Quiz
        quiz_tag: "Diagnóstico Rápido",
        quiz_title: "Quiz: Encontre seu Verde",
        quiz_desc: "Responda a 4 perguntas simples sobre sua rotina e espaço, e recomendaremos as espécies e serviços ideais para você.",
        quiz_step: "Etapa",
        quiz_of: "de",
        quiz_btn_back: "Voltar",
        quiz_btn_next: "Avançar",
        quiz_result_tag: "Resultado do Diagnóstico",
        quiz_result_title: "Sua Combinação Botânica Ideal",
        quiz_result_desc: "Com base nas suas respostas, desenhamos o perfil perfeito para o seu ambiente.",
        quiz_res_species: "Espécies Recomendadas",
        quiz_res_service: "Serviço Recomendado",
        quiz_btn_wa: "Enviar Diagnóstico para a Paula via WhatsApp",
        quiz_btn_restart: "Refazer o Diagnóstico",

        // Assistente Botânica IA
        ai_tag: "Consultoria Inteligente • Gemini IA",
        ai_title: "Assistente Botânica Bien Vivir",
        ai_desc: "Pergunte sobre luz, regas, espécies para varandas do Rio ou sobre o serviço de Babá de Plantas.",
        ai_chip1: "☀️ Sol forte na varanda",
        ai_chip2: "🪴 Pouca luz em casa",
        ai_chip3: "🌿 Babá de Plantas",
        ai_btn_send: "Perguntar",
        ai_sending: "Consultando...",
        ai_welcome: "Olá! Sou a assistente botânica da Bien Vivir Paisagismo. Como posso ajudar com suas plantas, varanda ou projeto hoje?",
        ai_error_offline: "No momento o chat IA está disponível apenas no servidor online. Fale direto com a Paula pelo WhatsApp (21) 99958-4451!",
        ai_error_generic: "Não consegui responder agora. Tente novamente em instantes ou fale com a Paula pelo WhatsApp (21) 99958-4451.",

        // Contato
        form_title: "Envie sua Mensagem",
        form_desc: "Agende uma consultoria com Paula ou tire dúvidas sobre nossas plantas, serviços e projetos sob medida.",
        form_lbl_name: "Nome Completo",
        form_lbl_email: "E-mail",
        form_lbl_phone: "WhatsApp / Telefone",
        form_lbl_msg: "Mensagem",
        form_btn_send: "Enviar Mensagem",
        form_sending: "Enviando mensagem...",
        form_success: "Mensagem enviada com sucesso! A Paula entrará em contato em breve.",
        loc_tag: "Loja Física & Atendimento",
        loc_title: "Visite a Bien Vivir no Centro",
        loc_intro: "Nosso espaço foi pensado com muito acolhimento. Venha tomar um café conosco, escolher suas plantas ou conversar pessoalmente com Paula sobre seu projeto.",
        loc_lbl_address: "Endereço",
        loc_lbl_phone: "WhatsApp & Telefone",
        loc_lbl_email: "E-mail & CNPJ",
        map_hint: "Rua Carlos Sampaio, 57 B • Cruz Vermelha",
        map_btn: "Ver no Google Maps",

        // Rodapé
        footer_bio: "Consultoria botânica humanizada, projetos de paisagismo e loja de plantas no Centro do Rio de Janeiro. Criado com amor por Paula.",
        footer_nav_title: "Navegação",
        footer_social_title: "Acompanhe Nosso Verde",
        footer_copy: "© 2026 Bien Vivir Paisagismo. Todos os direitos reservados.",
        footer_made_in: "\"O inverno nunca falha em se tornar Primavera.\" 🌸"
    },
    es: {
        accessibility_label: "Tamaño del texto:",
        nav_home: "Inicio",
        nav_about: "Quiénes Somos",
        nav_services: "Servicios",
        nav_shop: "Catálogo",
        nav_contact: "Contacto",
        btn_consultor: "Hablar con la Consultora",
        
        // Início / Hero
        hero_slogan: "\"Tú sueñas, nosotros realizamos\"",
        hero_tag: "Consultoría de Plantas y Paisajismo Carioca",
        hero_title: "Cuidamos de plantas y de personas",
        hero_subtitle: "Transforma tu ambiente con calidez, técnica y sensibilidad. Te ayudamos a cultivar tu refugio verde en Río de Janeiro según tu realidad, rutina y presupuesto.",
        hero_btn_quiz: "Descubre tu Verde",
        hero_btn_services: "Nuestros Servicios",

        // Ideologia / Diferenciais
        diferenciais_tag: "Nuestra Filosofía",
        diferenciais_title: "¿Por qué elegir Bien Vivir?",
        diferenciais_desc: "Creemos que todos pueden cultivar plantas en pequeños o grandes espacios. Nuestro trabajo une conocimiento botánico, escucha atenta y cariño.",
        dif_card1_title: "Consultoría Transparente y Ética",
        dif_card1_text: "Diagnóstico honesto y orientaciones claras. Te indicamos exactamente lo que tus plantas necesitan para vivir saludables.",
        dif_card2_title: "Proyectos Personalizados",
        dif_card2_text: "Cada hogar y empresa tiene su propia luz y ventilación. Creamos soluciones a medida para balcones, salas y fachadas.",
        dif_card3_title: "Plantas, Macetas y Cuadros Vivos",
        dif_card3_text: "Selección de especies adaptadas a Río, macetas decorativas, sustratos y arte vivo para embellecer tu entorno.",
        dif_card4_title: "Conocimiento Técnico y Práctico",
        dif_card4_text: "Formación botánica continua sumada a experiencia práctica en el terreno para garantizar hojas sanas y raíces fuertes.",
        dif_card5_title: "Atención Humanizada",
        dif_card5_text: "Acompañamiento cercano y empático. Te enseñamos a cuidar tus plantas y también las cuidamos por ti.",

        // Depoimentos
        test_tag: "Testimonios",
        test_title: "Lo que dicen nuestros clientes",
        test_desc: "La experiencia de quienes transformaron sus espacios en Río de Janeiro con la consultoría de Paula y Bien Vivir.",
        test_card1_text: "\"Paula tiene una sensibilidad única. Entendió perfectamente la luz de mi balcón en Cruz Vermelha y me explicó el riego exacto. ¡Mis plantas nunca estuvieron tan hermosas!\"",
        test_card1_name: "Ana Paula Ribeiro",
        test_card1_loc: "Centro • Balcón Residencial",
        test_card2_text: "\"El servicio de Babá de Plantas salvó mi jardín cuando viajé 20 días por trabajo. Regresé y encontré todo fertilizado y radiante. ¡Confianza absoluta!\"",
        test_card2_name: "Marcelo Silveira",
        test_card2_loc: "Glória • Cuidado en Viajes",
        test_card3_text: "\"Instalamos un cuadro vivo en la recepción de nuestra clínica. El ambiente se volvió muy acogedor y los pacientes siempre elogian la frescura de la entrada.\"",
        test_card3_name: "Camila Lins",
        test_card3_loc: "Lapa • Paisagismo Corporativo",

        // Quem Somos
        about_tag: "Nuestra Trayectoria",
        about_title: "Quiénes Somos y La Historia de Paula",
        about_lead: "Bien Vivir Paisagismo nació de una historia de superación, transformación personal y profunda conexión con la naturaleza.",
        about_p1: "Antes de emprender, <strong>Paula</strong> trabajaba como asistente social bajo contrato tradicional. Su relación más intensa con las plantas surgió en un momento de profundo duelo tras la pérdida de su padre. Junto a su hermana, comenzó a adquirir plantas y encontró en el cultivo y la artesanía un refugio sanador para superar un cuadro severo de agotamiento y reconstruir su propósito de vida.",
        about_p2: "Graduada en <strong>Servicio Social</strong>, Paula transformó esa escucha generosa en vocação profesional. Comenzó en su casa en Cabo Frio hasta abrir la tienda física en <strong>Rua Carlos Sampaio, 57 B, en el Centro de Río de Janeiro</strong>.",
        about_p3: "Con formación especializada en paisajismo y constante capacitación técnica, Bien Vivir une el rigor botánico con la empatía humana: <em>vender y cuidar de plantas, cuidando también de las personas.</em>",
        badge_loc: "Centro • Cruz Vermelha",
        badge_human: "Atención Acogedora",
        badge_bio: "Amor a la Naturaleza",
        about_quote: "\"Un cactus tiene espinas y, aun así, florece. El invierno nunca falla en convertirse en Primavera.\" 🌵🌸",
        ideology_miss_lbl: "Misión",
        ideology_miss_txt: "Ofrecer experiencias diferenciadas que transforman ambientes y promueven el bienestar y la biofilia a través del paisajismo humanizado.",
        ideology_vis_lbl: "Visión",
        ideology_vis_txt: "Convertirse en referencia nacional e internacional en paisajismo humanizado y consultoría botánica con propósito.",
        ideology_val_lbl: "Valores",
        ideology_val_txt: "Ética, Transparencia, Compromiso, Respeto, Dedicación, Pasión por las Plantas, Humanización y Acogimiento.",

        // Serviços
        servicos_tag: "Portafolio Estratégico",
        servicos_title: "Nuestros Servicios de Paisajismo y Cuidados",
        servicos_desc: "\"Te enseño a cuidar tus plantas — y también las cuido por ti.\"",
        srv_badge_consult: "Consultoría Botánica",
        srv1_title: "Consultoría de Plantas y Cuidados",
        srv1_desc: "Diagnóstico botánico presencial u online, análisis de luz, ventilación y diseño de un plan personalizado de cultivo para tu espacio.",
        srv_badge_var: "Residencial",
        srv2_title: "Balcones y Terrazas Cariocas",
        srv2_desc: "Proyectos a medida para balcones pequeños y medianos, seleccionando macetas y especies resistentes al calor, sol y viento de Río.",
        srv_badge_corp: "Empresarial",
        srv3_title: "Paisajismo Corporativo y Comercial",
        srv3_desc: "Biofilia aplicada a oficinas, clínicas, hoteles y comercios en el Centro y Zona Sul para purificar el aire, reducir el estrés y elevar la imagen de marca.",
        srv_badge_vert: "Muros y Arte",
        srv4_title: "Jardines Verticales y Cuadros Vivos",
        srv4_desc: "Paredes verdes frondosas y cuadros botánicos vivos en madera reciclada, aportando naturaleza a interiores sin ocupar espacio de paso.",
        srv_badge_care: "Cuidados Especiales",
        srv5_title: "Mantenimiento y \"Babá de Plantas\"",
        srv5_desc: "Poda, fertilización, trasplante de macetas y el exclusivo servicio de cuidar con cariño tus plantas en tu casa mientras viajas.",
        srv_cta: "Solicitar Asesoría →",

        // Loja & Catálogo Digital
        loja_tag: "Catálogo Digital y Tienda Física",
        loja_title: "Plantas Seleccionadas y Cuadros Vivos",
        loja_desc: "Pide tu catálogo actualizado por WhatsApp. ¡Te enviamos fotos reales de las plantas, opciones de macetas y enlaces seguros para pago por transferencia o tarjeta!",
        cat_badge: "📲 Atención y Pago Fácil",
        cat_banner_title: "¿Deseas recibir nuestro catálogo completo por WhatsApp?",
        cat_banner_desc: "Recibe fotos de las plantas disponibles de la semana, resuelve dudas con Paula y finaliza tu pedido con link de pago o transferencia bancaria.",
        cat_btn_request: "💬 Pedir Catálogo con Link de Pago",
        filter_all: "Todos los Destacados",
        filter_frames: "Cuadros Vivos",
        filter_tropical: "Plantas Tropicales",
        filter_succulents: "Suculentas y Cactus",
        filter_pots: "Macetas y Sustratos",
        loja_cta_text: "¿Buscas una especie en particular o deseas entrega programada en Río de Janeiro?",
        loja_cta_btn: "Coordinar Pedido por WhatsApp",
        btn_consult_prod: "Pedir por WhatsApp",

        // Quiz
        quiz_tag: "Diagnóstico Rápido",
        quiz_title: "Quiz: Encuentra tu Verde",
        quiz_desc: "Responde 4 preguntas sencillas sobre tu rutina y espacio, y te recomendaremos las especies y servicios ideales.",
        quiz_step: "Paso",
        quiz_of: "de",
        quiz_btn_back: "Volver",
        quiz_btn_next: "Avanzar",
        quiz_result_tag: "Resultado del Diagnóstico",
        quiz_result_title: "Tu Combinación Botánica Ideal",
        quiz_result_desc: "Con base en tus respuestas, diseñamos el perfil botánico ideal para tu entorno.",
        quiz_res_species: "Especies Recomendadas",
        quiz_res_service: "Servicio Recomendado",
        quiz_btn_wa: "Enviar Diagnóstico a Paula por WhatsApp",
        quiz_btn_restart: "Repetir el Diagnóstico",

        // Assistente Botânica IA
        ai_tag: "Consultoría Inteligente • Gemini IA",
        ai_title: "Asistente Botánica Bien Vivir",
        ai_desc: "Pregunta sobre luz, riego, especies para balcones de Río o sobre el servicio de Babá de Plantas.",
        ai_chip1: "☀️ Sol fuerte en el balcón",
        ai_chip2: "🪴 Poca luz en casa",
        ai_chip3: "🌿 Babá de Plantas",
        ai_btn_send: "Preguntar",
        ai_sending: "Consultando...",
        ai_welcome: "¡Hola! Soy la asistente botánica de Bien Vivir Paisagismo. ¿Cómo puedo ayudarte hoy con tus plantas, balcón o proyecto?",
        ai_error_offline: "En este momento el chat IA solo funciona en el servidor activo. ¡Habla directo con Paula por WhatsApp al (21) 99958-4451!",
        ai_error_generic: "No pude responder en este momento. Intenta de nuevo en unos segundos o escribe a Paula por WhatsApp al (21) 99958-4451.",

        // Contato
        form_title: "Envíanos tu Mensaje",
        form_desc: "Agenda una consultoría con Paula o resuelve dudas sobre nuestras plantas, servicios y proyectos a medida.",
        form_lbl_name: "Nombre Completo",
        form_lbl_email: "Correo Electrónico",
        form_lbl_phone: "WhatsApp / Teléfono",
        form_lbl_msg: "Mensaje",
        form_btn_send: "Enviar Mensaje",
        form_sending: "Enviando mensaje...",
        form_success: "¡Mensaje enviado con éxito! Paula se pondrá en contacto en breve.",
        loc_tag: "Tienda Física y Atención",
        loc_title: "Visita Bien Vivir en el Centro",
        loc_intro: "Nuestro espacio fue diseñado con calidez. Ven a tomar un café con nosotros, elegir tus plantas o conversar con Paula sobre tu proyecto.",
        loc_lbl_address: "Dirección",
        loc_lbl_phone: "WhatsApp y Teléfono",
        loc_lbl_email: "Correo Electrónico y CNPJ",
        map_hint: "Rua Carlos Sampaio, 57 B • Cruz Vermelha",
        map_btn: "Ver en Google Maps",

        // Rodapé
        footer_bio: "Consultoría botánica humanizada, proyectos de paisajismo y tienda de plantas en el Centro de Río de Janeiro. Creado con amor por Paula.",
        footer_nav_title: "Navegación",
        footer_social_title: "Sigue Nuestro Verde",
        footer_copy: "© 2026 Bien Vivir Paisagismo. Todos los derechos reservados.",
        footer_made_in: "\"El invierno nunca falla en convertirse en Primavera.\" 🌸"
    }
};

let currentLang = localStorage.getItem('bienvivir_lang') || 'pt';

// ==========================================================================
// 2. Base de Dados de Produtos (Plantas Selecionadas, Quadros Vivos e Vasos)
// ==========================================================================
const PRODUTOS_DB = [
    // Quadros Vivos
    {
        id: 'q1',
        categoria: 'quadros',
        nome_pt: 'Quadro Vivo Botânico 40x40cm',
        nome_es: 'Cuadro Vivo Botánico 40x40cm',
        desc_pt: 'Moldura em madeira nobre com composição de samambaias e peperômias. Arte viva pronta para pendurar.',
        desc_es: 'Marco de madera noble con composición de helechos y peperomias. Arte vivo listo para colgar.',
        preco: 'R$ 280,00',
        tag_pt: 'Exclusivo',
        tag_es: 'Exclusivo',
        imagem: 'images/moneco.png'
    },
    {
        id: 'q2',
        categoria: 'quadros',
        nome_pt: 'Quadro Vivo Tropical 60x40cm',
        nome_es: 'Cuadro Vivo Tropical 60x40cm',
        desc_pt: 'Design exuberante com sistema de irrigação manual facilitada para paredes internas.',
        desc_es: 'Diseño frondoso con sistema de riego manual facilitado para paredes interiores.',
        preco: 'R$ 420,00',
        tag_pt: 'Destaque',
        tag_es: 'Destacado',
        imagem: 'images/moneco.png'
    },

    // Plantas Tropicais
    {
        id: 'p1',
        categoria: 'tropicais',
        nome_pt: 'Costela-de-Adão (Monstera)',
        nome_es: 'Costilla de Adán (Monstera)',
        desc_pt: 'Folhagem icônica e imponente para ambientes de meia-sombra. Traz frescor e elegância imediata.',
        desc_es: 'Follaje icónico y frondoso para ambientes de semisombra. Aporta frescura y elegancia inmediata.',
        preco: 'R$ 89,90',
        tag_pt: 'Mais Querida',
        tag_es: 'Favorita',
        imagem: 'images/plantas.png'
    },
    {
        id: 'p2',
        categoria: 'tropicais',
        nome_pt: 'Pacová Imperial',
        nome_es: 'Pacová Imperial',
        desc_pt: 'Folhas verde-escuras, carnudas e muito brilhantes. Excelente tolerância à sombra e ambientes internos.',
        desc_es: 'Hojas verde oscuro, carnosas y brillantes. Gran tolerancia a la sombra y ambientes interiores.',
        preco: 'R$ 75,00',
        tag_pt: 'Fácil Cuidado',
        tag_es: 'Fácil Cuidado',
        imagem: 'images/plantas.png'
    },
    {
        id: 'p3',
        categoria: 'tropicais',
        nome_pt: 'Ficus Lyrata Bambino',
        nome_es: 'Ficus Lyrata Bambino',
        desc_pt: 'Planta escultural perfeita para salas bem iluminadas e cantos de destaque com luz indireta.',
        desc_es: 'Planta escultural perfecta para salones luminosos y rincones destacados con luz indirecta.',
        preco: 'R$ 115,00',
        tag_pt: 'Elegância',
        tag_es: 'Elegancia',
        imagem: 'images/terraza.png'
    },

    // Suculentas & Cactos
    {
        id: 'p4',
        categoria: 'suculentas',
        nome_pt: 'Rosa de Pedra (Echeveria & Cactos)',
        nome_es: 'Rosa de Piedra (Echeveria & Cactus)',
        desc_pt: 'Composições botânicas simétricas em vasos artesanais. Perfeitas para peitoris ensolarados.',
        desc_es: 'Composiciones botánicas simétricas en macetas artesanales. Perfectas para repisas soleadas.',
        preco: 'R$ 28,00',
        tag_pt: 'Sol Pleno',
        tag_es: 'Pleno Sol',
        imagem: 'images/cactus.png'
    },
    {
        id: 'p5',
        categoria: 'suculentas',
        nome_pt: 'Cactos & Suculentas Raras',
        nome_es: 'Cactus & Suculentas Raras',
        desc_pt: 'Espécies esculturais selecionadas com baixa exigência hídrica e alta durabilidade.',
        desc_es: 'Especies esculturales seleccionadas con bajo requerimiento de riego y alta durabilidad.',
        preco: 'R$ 35,00',
        tag_pt: 'Resistente',
        tag_es: 'Resistente',
        imagem: 'images/cactus.png'
    },

    // Vasos & Substratos
    {
        id: 'i1',
        categoria: 'insumos',
        nome_pt: 'Vaso Terracota Artesanal',
        nome_es: 'Maceta Terracota Artesanal',
        desc_pt: 'Argila natural que permite a respiração da raiz e excelente drenagem da água.',
        desc_es: 'Arcilla natural que permite la transpiración de las raíces y un drenaje óptimo del agua.',
        preco: 'R$ 49,90',
        tag_pt: 'Artesanal',
        tag_es: 'Artesanal',
        imagem: 'images/varanda.png'
    },
    {
        id: 'i2',
        categoria: 'insumos',
        nome_pt: 'Substrato & Nutrição Especial',
        nome_es: 'Sustrato & Nutrición Especial',
        desc_pt: 'Mix enriquecido com matéria orgânica e vermiculita, ideal para plantio e manutenção.',
        desc_es: 'Mezcla enriquecida con materia orgánica y vermiculita, ideal para plantación y mantenimiento.',
        preco: 'R$ 29,90',
        tag_pt: 'Nutrição',
        tag_es: 'Nutrición',
        imagem: 'images/plantas.png'
    }
];

// ==========================================================================
// 3. Perguntas do Quiz Diagnóstico
// ==========================================================================
const QUIZ_QUESTIONS = {
    pt: [
        {
            titulo: 'Qual é o tipo de espaço que você quer transformar?',
            descricao: 'Isso nos ajuda a definir o layout e a circulação botânica ideal.',
            opcoes: [
                { texto: 'Varanda ou Sacada Pequena/Média', valor: 'varanda' },
                { texto: 'Quintal ou Jardim com Terraço', valor: 'jardim' },
                { texto: 'Interior (Apartamento sem varanda ou Escritório)', valor: 'interior' }
            ]
        },
        {
            titulo: 'Qual é a luminosidade do ambiente?',
            descricao: 'A incidência de luz natural é o fator determinante para a saúde das plantas.',
            opcoes: [
                { texto: 'Sol Pleno (Bate sol direto várias horas ao dia)', valor: 'sol_pleno' },
                { texto: 'Meia Sombra (Bate sol suave pela manhã ou fim de tarde)', valor: 'meia_sombra' },
                { texto: 'Sombra (Apenas claridade natural, sem sol direto)', valor: 'sombra' }
            ]
        },
        {
            titulo: 'Qual é a sua rotina de cuidados no dia a dia?',
            descricao: 'Escolheremos espécies que se adaptem ao tempo que você tem disponível.',
            opcoes: [
                { texto: 'Muito agitada (Quero plantas que tolerem esquecimentos)', valor: 'ocupado' },
                { texto: 'Consigo regar e adubar 2 a 3 vezes por semana', valor: 'medio' },
                { texto: 'Adoro cuidar de plantas e mexer na terra', valor: 'dedo_verde' }
            ]
        },
        {
            titulo: 'Qual é o estilo estético que você mais gosta?',
            descricao: 'O projeto deve refletir sua personalidade e aconchego.',
            opcoes: [
                { texto: 'Ambiente Verde Frondoso (Muitas folhas e volume botânico)', valor: 'urban_jungle' },
                { texto: 'Minimalista & Quadros Vivos (Linhas limpas e vasos modernos)', valor: 'minimalista' },
                { texto: 'Horta & Temperos (Praticidade e aromas na cozinha)', valor: 'horta' }
            ]
        }
    ],
    es: [
        {
            titulo: '¿Qué tipo de espacio deseas transformar?',
            descricao: 'Esto nos permite definir la distribución y circulación botánica ideal.',
            opcoes: [
                { texto: 'Balcón o Terraza Pequeña/Mediana', valor: 'varanda' },
                { texto: 'Patio o Jardín con Tierra', valor: 'jardim' },
                { texto: 'Interior (Apartamento sin balcón u Oficina)', valor: 'interior' }
            ]
        },
        {
            titulo: '¿Cómo es la luminosidad del ambiente?',
            descricao: 'La luz natural directa es el factor determinante para la salud botánica.',
            opcoes: [
                { texto: 'Pleno Sol (Sol directo durante varias horas al día)', valor: 'sol_pleno' },
                { texto: 'Semisombra (Sol suave por la mañana o al atardecer)', valor: 'meia_sombra' },
                { texto: 'Sombra (Claridad natural difusa, sin sol directo)', valor: 'sombra' }
            ]
        },
        {
            titulo: '¿Cuál es tu rutina de cuidado diario?',
            descricao: 'Elegiremos especies que se adapten al tiempo del que dispones.',
            opcoes: [
                { texto: 'Muy ocupada (Quiero plantas que resistan descuidos)', valor: 'ocupado' },
                { texto: 'Puedo regar y revisar 2 a 3 veces por semana', valor: 'medio' },
                { texto: 'Me encanta cuidar plantas y dedicarles tiempo', valor: 'dedo_verde' }
            ]
        },
        {
            titulo: '¿Qué estilo estético prefieres?',
            descricao: 'El diseño botánico debe reflejar tu personalidad y confort.',
            opcoes: [
                { texto: 'Ambiente Verde Frondoso (Mucho volumen y hojas grandes)', valor: 'urban_jungle' },
                { texto: 'Minimalista y Cuadros Vivos (Líneas limpias y macetas de diseño)', valor: 'minimalista' },
                { texto: 'Huerto y Aromáticas (Especias frescas para cocinar)', valor: 'horta' }
            ]
        }
    ]
};

let quizRespostas = [];
let quizStepAtual = 0;
let activeFilter = 'all';
let aiInteractionId = null;
let aiHasUserMessages = false;

// ==========================================================================
// 4. Inicialização do Sistema
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
    initLanguageSwitcher();
    initAccessibility();
    initNavigation();
    initProductsShop();
    initQuiz();
    initBotanicalAssistant();
    initContactForm();
    applyTranslations(currentLang);
});

// ==========================================================================
// 5. Controle de Idioma
// ==========================================================================
function initLanguageSwitcher() {
    const btnPt = document.getElementById('lang-pt');
    const btnEs = document.getElementById('lang-es');

    btnPt.addEventListener('click', () => switchLanguage('pt'));
    btnEs.addEventListener('click', () => switchLanguage('es'));
}

function switchLanguage(lang) {
    if (currentLang === lang) return;
    currentLang = lang;
    localStorage.setItem('bienvivir_lang', lang);

    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
    });

    applyTranslations(lang);
    renderProducts(activeFilter);
    renderQuizStep();
}

function applyTranslations(lang) {
    const t = TRANSLATIONS[lang];
    if (!t) return;

    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'es';

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (t[key]) {
            el.innerHTML = t[key];
        }
    });

    const inputName = document.getElementById('form-name');
    const inputMsg = document.getElementById('form-message');
    if (inputName) {
        inputName.placeholder = lang === 'pt' ? 'Ex: Maria Souza' : 'Ej: María Gómez';
    }
    if (inputMsg) {
        inputMsg.placeholder = lang === 'pt' 
            ? 'Conte um pouco sobre seu espaço ou o serviço que você procura...' 
            : 'Cuéntanos un poco sobre tu espacio o el servicio que buscas...';
    }

    const aiInput = document.getElementById('ai-input');
    if (aiInput) {
        aiInput.placeholder = lang === 'pt'
            ? 'Digite sua dúvida sobre plantas ou paisagismo...'
            : 'Escribe tu duda sobre plantas o paisajismo...';
    }

    if (!aiHasUserMessages) {
        const welcomeEl = document.querySelector('#ai-messages .ai-msg.bot[data-welcome="true"]');
        if (welcomeEl && t.ai_welcome) {
            welcomeEl.textContent = t.ai_welcome;
        }
    }
}

// ==========================================================================
// 6. Acessibilidade (Escala de Fontes)
// ==========================================================================
function initAccessibility() {
    const btnDecrease = document.getElementById('btn-font-decrease');
    const btnReset = document.getElementById('btn-font-reset');
    const btnIncrease = document.getElementById('btn-font-increase');

    const savedScale = parseFloat(localStorage.getItem('bienvivir_font_scale')) || 1.0;
    applyFontScale(savedScale);

    btnDecrease.addEventListener('click', () => applyFontScale(0.9));
    btnReset.addEventListener('click', () => applyFontScale(1.0));
    btnIncrease.addEventListener('click', () => applyFontScale(1.15));
}

function applyFontScale(scale) {
    document.documentElement.style.setProperty('--font-scale', scale);
    localStorage.setItem('bienvivir_font_scale', scale);

    const btnDecrease = document.getElementById('btn-font-decrease');
    const btnReset = document.getElementById('btn-font-reset');
    const btnIncrease = document.getElementById('btn-font-increase');

    [btnDecrease, btnReset, btnIncrease].forEach(btn => btn.classList.remove('active'));

    if (scale < 0.95) btnDecrease.classList.add('active');
    else if (scale > 1.05) btnIncrease.classList.add('active');
    else btnReset.classList.add('active');
}

// ==========================================================================
// 7. Navegação e Cabeçalho
// ==========================================================================
function initNavigation() {
    const header = document.getElementById('header');
    const menuToggle = document.getElementById('menu-toggle');
    const mainNav = document.getElementById('main-nav');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 40) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        highlightNavLinkOnScroll();
    });

    menuToggle.addEventListener('click', () => {
        const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
        menuToggle.setAttribute('aria-expanded', !isExpanded);
        mainNav.classList.toggle('active');
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            menuToggle.setAttribute('aria-expanded', 'false');
            mainNav.classList.remove('active');
        });
    });

    function highlightNavLinkOnScroll() {
        const sections = document.querySelectorAll('section[id]');
        const scrollPosition = window.scrollY + 140;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }
}

// ==========================================================================
// 8. Catálogo da Loja Física
// ==========================================================================
function initProductsShop() {
    const filterButtons = document.querySelectorAll('.filter-btn');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            activeFilter = button.getAttribute('data-filter');
            
            const grid = document.getElementById('produtos-grid');
            grid.style.opacity = '0';
            grid.style.transform = 'translateY(8px)';
            grid.style.transition = 'opacity 0.2s ease, transform 0.2s ease';
            
            setTimeout(() => {
                renderProducts(activeFilter);
                grid.style.opacity = '1';
                grid.style.transform = 'translateY(0)';
            }, 200);
        });
    });

    renderProducts('all');
}

function renderProducts(category) {
    const grid = document.getElementById('produtos-grid');
    if (!grid) return;

    grid.innerHTML = '';
    const t = TRANSLATIONS[currentLang];
    
    const filtered = category === 'all' 
        ? PRODUTOS_DB 
        : PRODUTOS_DB.filter(p => p.categoria === category);

    filtered.forEach(p => {
        const nome = currentLang === 'es' ? p.nome_es : p.nome_pt;
        const desc = currentLang === 'es' ? p.desc_es : p.desc_pt;
        const tag = currentLang === 'es' ? p.tag_es : p.tag_pt;
        const msgWa = currentLang === 'es'
            ? `Hola Paula, me interesa consultar la disponibilidad del producto: ${encodeURIComponent(nome)}`
            : `Olá Paula, gostaria de consultar a disponibilidade do produto: ${encodeURIComponent(nome)}`;

        const card = document.createElement('article');
        card.className = 'produto-card fade-in';
        card.innerHTML = `
            <div class="produto-img-container">
                <span class="produto-badge">${tag}</span>
                <img src="${p.imagem}" alt="${nome}" loading="lazy">
            </div>
            <div class="produto-info">
                <h3>${nome}</h3>
                <p>${desc}</p>
                <div class="produto-meta">
                    <span class="produto-price">${p.preco}</span>
                    <a href="https://wa.me/5521999584451?text=${msgWa}" 
                       target="_blank" 
                       rel="noopener noreferrer" 
                       class="btn-text">
                       ${t.btn_consult_prod} →
                    </a>
                </div>
            </div>
        `;
        grid.appendChild(card);
    });
}

// ==========================================================================
// 9. Quiz Interativo de Diagnóstico
// ==========================================================================
function initQuiz() {
    renderQuizStep();
}

function renderQuizStep() {
    const content = document.getElementById('quiz-content');
    if (!content) return;

    const questions = QUIZ_QUESTIONS[currentLang];
    const t = TRANSLATIONS[currentLang];

    if (quizStepAtual < questions.length) {
        const pergunta = questions[quizStepAtual];
        
        let indicatorHtml = '';
        for (let i = 0; i < questions.length; i++) {
            let statusClass = '';
            if (i === quizStepAtual) statusClass = 'active';
            else if (i < quizStepAtual) statusClass = 'completed';
            indicatorHtml += `<div class="quiz-indicator-dot ${statusClass}">${i + 1}</div>`;
        }

        const progressoPercent = (quizStepAtual / (questions.length - 1)) * 100;

        content.innerHTML = `
            <div class="quiz-step-indicator">
                <div class="quiz-indicator-bar" style="width: ${progressoPercent}%"></div>
                ${indicatorHtml}
            </div>
            <h3 class="quiz-question-title">${pergunta.titulo}</h3>
            <p class="quiz-question-desc">${pergunta.descricao}</p>
            <div class="quiz-options">
                ${pergunta.opcoes.map((opcao, index) => `
                    <div class="quiz-option" data-index="${index}" id="option-${index}">
                        <span class="quiz-option-text">${opcao.texto}</span>
                        <div class="quiz-option-check"></div>
                    </div>
                `).join('')}
            </div>
            <div class="quiz-navigation">
                <button type="button" class="btn btn-secondary ${quizStepAtual === 0 ? 'hidden-btn' : ''}" id="quiz-back-btn">${t.quiz_btn_back}</button>
                <span class="quiz-step-text">${t.quiz_step} ${quizStepAtual + 1} ${t.quiz_of} ${questions.length}</span>
                <button type="button" class="btn btn-primary" id="quiz-next-btn" disabled>${t.quiz_btn_next}</button>
            </div>
        `;

        const backBtn = document.getElementById('quiz-back-btn');
        if (quizStepAtual === 0 && backBtn) {
            backBtn.style.visibility = 'hidden';
        }

        const opcoesElements = document.querySelectorAll('.quiz-option');
        const nextBtn = document.getElementById('quiz-next-btn');

        opcoesElements.forEach(opt => {
            opt.addEventListener('click', () => {
                opcoesElements.forEach(o => o.classList.remove('selected'));
                opt.classList.add('selected');
                nextBtn.removeAttribute('disabled');
            });
        });

        nextBtn.addEventListener('click', () => {
            const selectedOpt = document.querySelector('.quiz-option.selected');
            const selectedIdx = parseInt(selectedOpt.getAttribute('data-index'));
            quizRespostas[quizStepAtual] = pergunta.opcoes[selectedIdx];
            
            quizStepAtual++;
            
            content.style.opacity = '0';
            setTimeout(() => {
                renderQuizStep();
                content.style.opacity = '1';
            }, 180);
        });

        if (quizStepAtual > 0) {
            document.getElementById('quiz-back-btn').addEventListener('click', () => {
                quizStepAtual--;
                content.style.opacity = '0';
                setTimeout(() => {
                    renderQuizStep();
                    content.style.opacity = '1';
                }, 180);
            });
        }
    } else {
        renderQuizResult();
    }
}

function renderQuizResult() {
    const content = document.getElementById('quiz-content');
    const t = TRANSLATIONS[currentLang];
    
    const rEspaco = quizRespostas[0].valor;
    const rLuz = quizRespostas[1].valor;
    const rRotina = quizRespostas[2].valor;

    let recomendacoesPlantas = [];
    let servicoRecomendado = '';
    let descricaoRecomendacao = '';

    if (currentLang === 'pt') {
        if (rLuz === 'sol_pleno') {
            recomendacoesPlantas = ['Rosa de Pedra (Echeveria)', 'Cactos Variados', 'Jasmim-manga', 'Alecrim'];
            descricaoRecomendacao = 'Seu espaço recebe sol direto com intensidade! Perfeito para espécies suculentas esculturais e plantas resistentes ao clima carioca.';
        } else if (rLuz === 'meia_sombra') {
            recomendacoesPlantas = ['Costela-de-Adão (Monstera)', 'Ficus Lyrata', 'Samambaia Americana', 'Asplênio'];
            descricaoRecomendacao = 'Luminosidade equilibrada! Espécies tropicais adoram sol suave matinal e trazem muito frescor e volume ao ambiente.';
        } else {
            recomendacoesPlantas = ['Pacová Imperial', 'Zamioculca', 'Espada de São Jorge', 'Jiboia Verde'];
            descricaoRecomendacao = 'Claridade natural suave sem sol direto. Folhagens nobres de sombra, de altíssima durabilidade e cuidados descomplicados.';
        }

        if (rRotina === 'ocupado') {
            recomendacoesPlantas = ['Pacová Imperial', 'Espada de São Jorge', 'Zamioculca', 'Rosa de Pedra'];
            descricaoRecomendacao += ' Selecionamos plantas com grande autonomia e indicamos o serviço de Babá de Plantas para suas viagens.';
        }

        if (rEspaco === 'interior') servicoRecomendado = 'Consultoria de Plantas & Quadros Vivos';
        else if (rEspaco === 'varanda') servicoRecomendado = 'Projetos de Varandas & Sacadas Cariocas';
        else servicoRecomendado = 'Consultoria de Paisagismo & Manutenção';

        var msgWhatsApp = `Olá Paula! Fiz o Quiz Diagnóstico no site da Bien Vivir Paisagismo.
Gostaria de uma orientação para o meu espaço.
Resultados:
- Espaço: ${quizRespostas[0].texto}
- Luz: ${quizRespostas[1].texto}
- Rotina: ${quizRespostas[2].texto}
- Estilo: ${quizRespostas[3].texto}

Recomendação:
- Serviço: ${servicoRecomendado}`;
    } else {
        if (rLuz === 'sol_pleno') {
            recomendacoesPlantas = ['Rosa de Piedra (Echeveria)', 'Cactus Variados', 'Jazmín Mango', 'Romero'];
            descricaoRecomendacao = '¡Tu espacio recibe sol directo intenso! Ideal para especies suculentas esculturales y plantas resistentes al calor de Río.';
        } else if (rLuz === 'meia_sombra') {
            recomendacoesPlantas = ['Costilla de Adán (Monstera)', 'Ficus Lyrata', 'Helecho Americano', 'Asplenio'];
            descricaoRecomendacao = '¡Luz equilibrada! Las especies tropicales prosperan con la luz suave y aportan gran frescura y volumen al espacio.';
        } else {
            recomendacoesPlantas = ['Pacová Imperial', 'Zamioculca', 'Espada de San Jorge', 'Pothos Verde'];
            descricaoRecomendacao = 'Claridad natural difusa sin sol directo. Follajes elegantes de sombra, de gran durabilidad y cuidados muy sencillos.';
        }

        if (rRotina === 'ocupado') {
            recomendacoesPlantas = ['Pacová Imperial', 'Espada de San Jorge', 'Zamioculca', 'Rosa de Piedra'];
            descricaoRecomendacao += ' Seleccionamos plantas con gran autonomía y sugerimos el servicio de Babá de Plantas para tus viajes.';
        }

        if (rEspaco === 'interior') servicoRecomendado = 'Consultoría de Plantas y Cuadros Vivos';
        else if (rEspaco === 'varanda') servicoRecomendado = 'Diseño de Balcones y Terrazas Cariocas';
        else servicoRecomendado = 'Consultoría de Paisajismo y Mantenimiento';

        var msgWhatsApp = `Hola Paula! Hice el Quiz Diagnóstico en el sitio web de Bien Vivir Paisagismo.
Me gustaría una orientación para mi espacio.
Resultados:
- Espacio: ${quizRespostas[0].texto}
- Luz: ${quizRespostas[1].texto}
- Rutina: ${quizRespostas[2].texto}
- Estilo: ${quizRespostas[3].texto}

Recomendación:
- Servicio: ${servicoRecomendado}`;
    }

    const linkWhatsApp = `https://wa.me/5521999584451?text=${encodeURIComponent(msgWhatsApp)}`;

    content.innerHTML = `
        <div class="quiz-result-header fade-in">
            <span class="section-tag">${t.quiz_result_tag}</span>
            <h3 class="quiz-result-title">${t.quiz_result_title}</h3>
            <p class="quiz-question-desc">${t.quiz_result_desc}</p>
        </div>

        <div class="quiz-result-grid fade-in">
            <div class="quiz-result-card">
                <h4>${t.quiz_res_species}</h4>
                <ul>
                    ${recomendacoesPlantas.map(planta => `<li>${planta}</li>`).join('')}
                </ul>
            </div>
            <div class="quiz-result-card">
                <h4>${t.quiz_res_service}</h4>
                <p><strong>${servicoRecomendado}</strong></p>
                <p style="margin-top: 10px; font-size: 0.85rem; color: var(--text-muted); font-weight: 300;">
                    ${descricaoRecomendacao}
                </p>
            </div>
        </div>

        <div class="quiz-result-actions fade-in">
            <a href="${linkWhatsApp}" target="_blank" rel="noopener noreferrer" class="btn btn-primary" id="quiz-wa-submit">
                ${t.quiz_btn_wa}
            </a>
            <button type="button" class="btn btn-secondary btn-xs" id="quiz-restart-btn">${t.quiz_btn_restart}</button>
        </div>
    `;

    document.getElementById('quiz-restart-btn').addEventListener('click', () => {
        quizStepAtual = 0;
        quizRespostas = [];
        content.style.opacity = '0';
        setTimeout(() => {
            renderQuizStep();
            content.style.opacity = '1';
        }, 180);
    });
}

// ==========================================================================
// 10. Formulário de Contato
// ==========================================================================
function initContactForm() {
    const form = document.getElementById('contact-form');
    const statusMsg = document.getElementById('form-status');
    const submitBtn = document.getElementById('form-submit-btn');

    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const t = TRANSLATIONS[currentLang];
        
        submitBtn.setAttribute('disabled', 'true');
        submitBtn.innerText = t.form_sending;
        statusMsg.className = 'form-status-msg';
        statusMsg.innerText = '';

        setTimeout(() => {
            submitBtn.removeAttribute('disabled');
            submitBtn.innerText = t.form_btn_send;
            
            statusMsg.classList.add('success');
            statusMsg.innerText = t.form_success;
            
            form.reset();
            
            setTimeout(() => {
                statusMsg.innerText = '';
                statusMsg.className = 'form-status-msg';
            }, 5000);
        }, 1200);
    });
}

// ==========================================================================
// 11. Assistente Botânica IA (Google Gemini via /api/assistant)
// ==========================================================================
function initBotanicalAssistant() {
    const messagesBox = document.getElementById('ai-messages');
    const form = document.getElementById('ai-form');
    const input = document.getElementById('ai-input');
    const submitBtn = document.getElementById('ai-submit-btn');
    const chips = document.querySelectorAll('.ai-chip');

    if (!messagesBox || !form || !input || !submitBtn) return;

    function appendMessage(role, text, options = {}) {
        const bubble = document.createElement('div');
        bubble.className = `ai-msg ${role}${options.loading ? ' loading' : ''}`;
        if (options.welcome) bubble.setAttribute('data-welcome', 'true');
        bubble.textContent = text;
        messagesBox.appendChild(bubble);
        messagesBox.scrollTop = messagesBox.scrollHeight;
        return bubble;
    }

    appendMessage('bot', TRANSLATIONS[currentLang].ai_welcome, { welcome: true });

    async function sendQuestion(questionText) {
        const t = TRANSLATIONS[currentLang];
        const cleanText = questionText.trim();
        if (!cleanText) return;

        aiHasUserMessages = true;
        appendMessage('user', cleanText);
        input.value = '';

        submitBtn.setAttribute('disabled', 'true');
        input.setAttribute('disabled', 'true');
        submitBtn.textContent = t.ai_sending;

        const loadingBubble = appendMessage('bot', '...', { loading: true });

        try {
            if (window.location.protocol === 'file:') {
                throw new Error('FILE_PROTOCOL');
            }

            const response = await fetch('/api/assistant', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    message: cleanText,
                    lang: currentLang,
                    previousInteractionId: aiInteractionId
                })
            });

            const data = await response.json();
            if (!response.ok || !data?.reply) {
                throw new Error(data?.error || 'API_ERROR');
            }

            aiInteractionId = data.interactionId || aiInteractionId;
            loadingBubble.classList.remove('loading');
            loadingBubble.textContent = data.reply;
        } catch (err) {
            loadingBubble.classList.remove('loading');
            loadingBubble.textContent = err.message === 'FILE_PROTOCOL'
                ? t.ai_error_offline
                : t.ai_error_generic;
        } finally {
            submitBtn.removeAttribute('disabled');
            input.removeAttribute('disabled');
            submitBtn.textContent = TRANSLATIONS[currentLang].ai_btn_send;
            messagesBox.scrollTop = messagesBox.scrollHeight;
            input.focus();
        }
    }

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        sendQuestion(input.value);
    });

    chips.forEach((chip) => {
        chip.addEventListener('click', () => {
            const promptAttr = currentLang === 'es' ? 'data-prompt-es' : 'data-prompt-pt';
            const prompt = chip.getAttribute(promptAttr);
            if (prompt) sendQuestion(prompt);
        });
    });
}
