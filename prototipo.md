<!-- image.png -->
<!DOCTYPE html>

<html lang="pt-BR"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>OfferGen AI - Editor de Ofertas</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@600;700&amp;family=Open+Sans:wght@400;600&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
      tailwind.config = {
        darkMode: "class",
        theme: {
          extend: {
            "colors": {
                    "on-error": "#ffffff",
                    "error": "#ba1a1a",
                    "tertiary-fixed-dim": "#b6d170",
                    "outline-variant": "#c4c6d2",
                    "on-secondary-container": "#003c88",
                    "on-primary-container": "#7792d5",
                    "on-error-container": "#93000a",
                    "primary-fixed-dim": "#b1c5ff",
                    "on-surface": "#071c33",
                    "secondary-container": "#82aafe",
                    "on-primary-fixed": "#001946",
                    "surface-light": "#e2e4e5",
                    "on-background": "#071c33",
                    "text-on-primary": "#ffffff",
                    "surface-variant": "#d3e4ff",
                    "surface": "#f8f9ff",
                    "on-primary": "#ffffff",
                    "on-tertiary-fixed-variant": "#3a4d00",
                    "on-tertiary": "#ffffff",
                    "outline": "#747781",
                    "inverse-primary": "#b1c5ff",
                    "surface-container": "#e6eeff",
                    "inverse-surface": "#1e3149",
                    "surface-tint": "#415c9c",
                    "surface-container-highest": "#d3e4ff",
                    "on-surface-variant": "#444650",
                    "on-tertiary-fixed": "#151f00",
                    "surface-container-high": "#dce9ff",
                    "on-secondary-fixed": "#001a42",
                    "background": "#f8f9ff",
                    "error-container": "#ffdad6",
                    "on-tertiary-container": "#839c42",
                    "on-primary-fixed-variant": "#284483",
                    "on-secondary": "#ffffff",
                    "on-secondary-fixed-variant": "#0d4491",
                    "secondary-fixed-dim": "#aec6ff",
                    "inverse-on-surface": "#eaf1ff",
                    "tertiary-container": "#233000",
                    "action-green": "#738b33",
                    "tertiary": "#121a00",
                    "surface-container-lowest": "#ffffff",
                    "surface-container-low": "#eff4ff",
                    "surface-bright": "#f8f9ff",
                    "tertiary-fixed": "#d2ed89",
                    "primary-container": "#022866",
                    "surface-dim": "#c8dbfa",
                    "primary-fixed": "#dae2ff",
                    "text-on-secondary": "#ffffff",
                    "primary": "#00153e",
                    "surface-white": "#ffffff",
                    "secondary-fixed": "#d8e2ff",
                    "secondary": "#305cab"
            },
            "borderRadius": {
                    "DEFAULT": "0.25rem",
                    "lg": "0.5rem",
                    "xl": "0.75rem",
                    "full": "9999px"
            },
            "spacing": {
                    "lg": "1.5rem",
                    "gutter": "1rem",
                    "md": "1rem",
                    "margin-mobile": "1rem",
                    "xl": "2rem",
                    "margin-desktop": "2.5rem",
                    "xs": "0.25rem",
                    "sm": "0.5rem"
            },
            "fontFamily": {
                    "body-md": ["Open Sans"],
                    "body-lg": ["Open Sans"],
                    "headline-sm": ["Montserrat"],
                    "display-lg": ["Montserrat"],
                    "headline-md": ["Montserrat"],
                    "label-md": ["Open Sans"],
                    "display-lg-mobile": ["Montserrat"],
                    "button-text": ["Montserrat"]
            },
            "fontSize": {
                    "body-md": ["14px", {"lineHeight": "1.6", "fontWeight": "400"}],
                    "body-lg": ["16px", {"lineHeight": "1.6", "fontWeight": "400"}],
                    "headline-sm": ["20px", {"lineHeight": "1.4", "fontWeight": "600"}],
                    "display-lg": ["40px", {"lineHeight": "1.2", "fontWeight": "700"}],
                    "headline-md": ["24px", {"lineHeight": "1.3", "fontWeight": "700"}],
                    "label-md": ["12px", {"lineHeight": "1.4", "letterSpacing": "0.02em", "fontWeight": "600"}],
                    "display-lg-mobile": ["32px", {"lineHeight": "1.2", "fontWeight": "700"}],
                    "button-text": ["14px", {"lineHeight": "1", "letterSpacing": "0.05em", "fontWeight": "700"}]
            }
          },
        },
      }
    </script>
<style>.whatsapp-bg {
    background-color: #efeae2;
    background-image: url(https://lh3.googleusercontent.com/aida-public/AB6AXuBNbd8u1R603Vuj94XPNKaN9nVIHUYmTpi6muX9cXqPIFqxQfyyFKwP3MJuSINdHkUh9LdYxsVDVRBRHDU7yaXuoSTEYMLT8YLzleLPib7K138rsb2k78WHbKqG2LMUOfm5aDp-lUWp89l6DaatWae_FxbntEzPcnuuCJQmJ_zTWqQp3lWIPX1ktmeE1zEhIbESxmb68olW8lHsf2Cc9zQY4cWjpLFK1sEs6L4ISRbHz790tfi4aYPicEQWnTILtMhHHwHNBfuAXtnv)
    }
.whatsapp-bubble {
    background-color: #fff;
    border-radius: 0 8px 8px 8px;
    box-shadow: 0 1px 0.5px rgba(0, 0, 0, 0.13)
    }
.offer-seal {
    transform: rotate(-5deg)
    }
.btn-3d {
    box-shadow: 0 2px 0 #5a6d28
    }
.btn-3d:active {
    box-shadow: none;
    transform: translatey(2px)
    }</style>
</head>
<body class="bg-surface font-body-md text-on-surface min-h-screen flex flex-col">
<!-- TopAppBar -->
<header class="bg-primary dark:bg-primary-container text-on-primary dark:text-on-primary-container flex justify-between items-center w-full px-margin-mobile md:px-margin-desktop py-4 shadow-md shadow-primary/20 sticky top-0 z-50">
<div class="flex items-center gap-4">
<h1 class="font-display-lg text-display-lg-mobile text-text-on-primary tracking-tight">OfferGen AI</h1>
<nav class="hidden md:flex gap-6 ml-8">
<a class="font-label-md text-label-md text-on-primary border-b-2 border-action-green pb-1" href="#">Generate</a>
<a class="font-label-md text-label-md text-on-primary/70 hover:text-on-primary transition-colors" href="#">History</a>
<a class="font-label-md text-label-md text-on-primary/70 hover:text-on-primary transition-colors" href="#">Pricing</a>
</nav>
</div>
<div class="flex items-center gap-4">
<span class="material-symbols-outlined hover:bg-primary-fixed-dim/10 p-2 rounded-full cursor-pointer transition-colors" data-icon="account_circle">account_circle</span>
<span class="material-symbols-outlined hover:bg-primary-fixed-dim/10 p-2 rounded-full cursor-pointer transition-colors" data-icon="settings">settings</span>
</div>
</header>
<main class="flex-grow flex flex-col md:flex-row p-margin-mobile md:p-margin-desktop gap-gutter lg:gap-xl max-w-7xl mx-auto w-full">
<!-- Left Column: AI Extraction & Editor -->
<section class="flex-1 space-y-6">
<div class="flex items-center gap-3">
<div class="bg-primary-container p-3 rounded-xl shadow-md">
<span class="material-symbols-outlined text-on-primary-container" data-icon="auto_awesome">auto_awesome</span>
</div>
<div>
<h2 class="font-headline-md text-headline-md text-primary">Editor de Oferta</h2>
<p class="font-body-md text-on-surface-variant">IA extraiu estes dados do seu link.</p>
</div>
</div>
<!-- Editor Form Card -->
<div class="bg-surface-white border border-outline-variant p-lg rounded-xl shadow-lg space-y-6">
<!-- Product Preview Mini -->
<div class="flex gap-4 p-md bg-surface-container rounded-lg border border-outline-variant/30">
<div class="w-24 h-24 bg-white rounded-lg overflow-hidden border border-outline-variant flex items-center justify-center">
<img alt="Máquina de Lavar" class="w-full h-full object-contain" data-alt="A clean, high-resolution product studio shot of a modern white washing machine against a pure white background. The lighting is soft and professional, highlighting the glossy textures and metallic details. The overall aesthetic is minimalist and high-end, fitting a premium commerce interface with deep blue and vibrant green accents elsewhere in the UI." src="https://lh3.googleusercontent.com/aida-public/AB6AXuD_1NzumiktTZCXcU5oH7TdCVx0ZYm86k3UIKYw7rVs3VPebfRCqiIOm9amaMoe3TcWp_QjyLq476BCJbYfWYubYAl2fWGtu3dOKIuGlo0pmqtlHuLcDKdQf8pUnC_sYWYx4IHH59Qx2hZ6EsgMlqe0OH3uxoXucAfvhuaeteBchl99fu0_ISvX8qHv71HglRYP54U8LMNHvGzIHjYadZaC4aqvOB8P2fLNWKBNiKR2isy6UksZ-1aQ89BY_WKddNlK3ehvcdpZwWJ_"/>
</div>
<div class="flex-1 space-y-1">
<label class="font-label-md text-label-md text-primary">Título do Produto</label>
<input class="w-full bg-surface-light border-none rounded-lg px-3 py-2 font-body-md focus:ring-2 focus:ring-primary" type="text" value="Tanquinho Colormaq 10kg - Branco"/>
</div>
</div>
<div class="grid grid-cols-2 gap-4">
<div class="space-y-1">
<label class="font-label-md text-label-md text-primary">Preço De (R$)</label>
<input class="w-full bg-surface-light border-none rounded-lg px-3 py-2 font-body-md focus:ring-2 focus:ring-primary" type="text" value="611,90"/>
</div>
<div class="space-y-1">
<label class="font-label-md text-label-md text-primary">Preço Por (R$)</label>
<input class="w-full bg-surface-light border-none rounded-lg px-3 py-2 font-body-md focus:ring-2 focus:ring-primary text-action-green font-bold" type="text" value="499,90"/>
</div>
</div>
<div class="space-y-1">
<label class="font-label-md text-label-md text-primary">Condição de Pagamento</label>
<input class="w-full bg-surface-light border-none rounded-lg px-3 py-2 font-body-md focus:ring-2 focus:ring-primary" type="text" value="10x sem juros no cartão 💳"/>
</div>
<div class="space-y-1">
<label class="font-label-md text-label-md text-primary">Link da Oferta</label>
<div class="flex gap-2">
<input class="flex-1 bg-surface-light border-none rounded-lg px-3 py-2 font-body-md focus:ring-2 focus:ring-primary truncate" type="text" value="https://loja.com/promo/tanquinho-10kg"/>
<button class="bg-secondary p-2 rounded-lg text-white">
<span class="material-symbols-outlined" data-icon="link">link</span>
</button>
</div>
</div>
<div class="pt-4 border-t border-outline-variant flex flex-col sm:flex-row gap-3">
<button class="flex-1 flex items-center justify-center gap-2 bg-surface-container-highest text-primary font-button-text text-button-text py-3 rounded-lg hover:bg-surface-dim transition-all">
<span class="material-symbols-outlined" data-icon="content_copy">content_copy</span>
                        Copiar Mensagem
                    </button>
<button class="flex-1 flex items-center justify-center gap-2 bg-action-green text-white font-button-text text-button-text py-3 rounded-lg btn-3d transition-all">
<span class="material-symbols-outlined" data-icon="send">send</span>
                        Enviar para WhatsApp
                    </button>
</div>
</div>
</section>
<!-- Right Column: WhatsApp Preview -->
<section class="flex-1 flex flex-col">
<div class="flex items-center justify-between mb-6">
<div class="flex items-center gap-3">
<div class="bg-secondary p-3 rounded-xl shadow-md">
<span class="material-symbols-outlined text-white" data-icon="visibility">visibility</span>
</div>
<h2 class="font-headline-md text-headline-md text-primary">Preview Mobile</h2>
</div>
<div class="bg-surface-container rounded-full px-4 py-1">
<span class="font-label-md text-label-md text-on-surface-variant">WhatsApp Style</span>
</div>
</div>
<!-- Mobile Frame -->
<div class="relative mx-auto w-full max-w-[360px] h-[640px] bg-white border-[8px] border-on-surface rounded-[40px] overflow-hidden shadow-2xl">
<!-- Status Bar -->
<div class="bg-[#075e54] h-6 w-full flex justify-between px-6 items-center">
<span class="text-white text-[10px]">12:45</span>
<div class="flex gap-1">
<span class="material-symbols-outlined text-white text-[12px]" data-icon="network_cell">network_cell</span>
<span class="material-symbols-outlined text-white text-[12px]" data-icon="battery_full">battery_full</span>
</div>
</div>
<!-- Chat Header -->
<div class="bg-[#075e54] p-3 flex items-center gap-2">
<span class="material-symbols-outlined text-white" data-icon="arrow_back">arrow_back</span>
<div class="w-8 h-8 rounded-full bg-surface-variant flex items-center justify-center overflow-hidden">
<img alt="Logo Grupo" data-alt="A professional circular logo emblem for a sales community, featuring a stylized shopping cart and star icons in vibrant blue and green. The design is modern, flat, and vector-based, set against a clean white background to emphasize high-conversion retail energy and trust." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCpt3jWBmfC6gpphjuvzwV2h36Z3RWPRtj4G0d47QH_Vo4lw-gttRcreGBvkQqxGy1tyOpBKnxmr8cp3Eiq5Nrdb89mPLPdXdh-7iDNxhyY-Nazj4EoORCGsz8i01aZ69dmjhVcETQRSOkvpjEWbUVSkbY863P0UHqqkAEAPj17AcO_KsPkz6Fl7ci9Q1ia97fcb2pRWVxzQ0hqKXgG-kRVV99bWkuy_6KQMGyf7N29YM9ZJfg8HnvsHUPaa6Kun5g0bfjKVnhpvaZC"/>
</div>
<div class="flex-1">
<p class="text-white font-bold text-xs truncate">Promoção todo dia 🛒🙌💳 #3</p>
<p class="text-white/80 text-[10px]">visto por último hoje às 12:40</p>
</div>
<span class="material-symbols-outlined text-white" data-icon="more_vert">more_vert</span>
</div>
<!-- Chat Body -->
<div class="whatsapp-bg flex-grow h-full p-4 overflow-y-auto relative">
<!-- Date Badge -->
<div class="flex justify-center mb-4">
<span class="bg-[#d1e4f4] text-on-surface-variant text-[10px] px-3 py-1 rounded-md shadow-sm uppercase font-bold">Hoje</span>
</div>
<!-- Message Bubble -->
<div class="whatsapp-bubble p-1 max-w-[90%] relative">
<div class="rounded-lg overflow-hidden mb-2">
<img alt="Produto" class="w-full" data-alt="A detailed studio photograph of a white household washing machine, showing its modern control panel and sleek design. The lighting is bright and airy, creating a fresh, clean feel that aligns with a high-end light-mode UI design. The subject is centered and crisp, intended for a mobile commerce application preview." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCB_FMkm-F6_2uwWY6cpABiGTuQQDXtYZfQNnJPm_1d3bvEM95LjtBxSRG_gf3aq3v9m4YF38Z2rTjW2DeRMMuNvULdWQrceUeKbjFHMuQiwx2QaDSXzfGqb5hbi5YrgrasTqX-9yrb61UWvgJnDtzG1EdKFyo1n81yFmQppYyn5zdgRDSXZBgxOG1VbuAnN9H8RHZK8i2yLPxG1yjpPXPZDqev_TUkvEJf6jy-ojshql5kwHCzxaeQ-ikzQQjQ8YHA43X0k5C-gnko"/>
</div>
<div class="px-2 pb-2 space-y-2">
<p class="text-on-surface text-sm">
                                👉 <b>Tanquinho Colormaq 10kg - Branco</b><br/><br/>
                                ❌ De <s>R$ 611,90</s><br/>
                                💸 Por <b>R$ 499,90</b><br/><br/>
                                💳 10x sem juros no cartão 🤩<br/><br/>
                                🔗 <u>https://loja.com/promo/tanquinho-10kg</u>
</p>
<div class="flex justify-end items-center gap-1">
<span class="text-[10px] text-on-surface-variant">12:45</span>
<span class="material-symbols-outlined text-[#4fc3f7] text-[14px]" data-icon="done_all">done_all</span>
</div>
</div>
<!-- Offer Seal Overlay -->
<div class="offer-seal absolute -top-4 -right-4 bg-action-green text-white w-16 h-16 rounded-full flex flex-col items-center justify-center border-2 border-white shadow-lg">
<span class="font-bold text-[14px] leading-tight">18%</span>
<span class="text-[8px] uppercase font-bold">OFF</span>
</div>
</div>
</div>
<!-- Bottom Input Bar -->
<div class="absolute bottom-0 left-0 w-full p-2 bg-[#efeae2] flex items-center gap-2">
<div class="flex-1 bg-white rounded-full flex items-center px-3 py-1 gap-2 shadow-sm">
<span class="material-symbols-outlined text-outline" data-icon="sentiment_satisfied">sentiment_satisfied</span>
<span class="text-outline text-xs flex-1">Mensagem</span>
<span class="material-symbols-outlined text-outline" data-icon="attach_file">attach_file</span>
<span class="material-symbols-outlined text-outline" data-icon="photo_camera">photo_camera</span>
</div>
<div class="w-10 h-10 rounded-full bg-[#075e54] flex items-center justify-center text-white shadow-md">
<span class="material-symbols-outlined" data-icon="mic">mic</span>
</div>
</div>
</div>
</section>
</main>
<!-- BottomNavBar (Mobile Only) -->
<nav class="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 py-2 md:hidden bg-surface-container-lowest dark:bg-inverse-surface border-t border-outline-variant/30 shadow-[0_-4px_10px_rgba(0,0,0,0.05)] rounded-t-xl">
<div class="flex flex-col items-center justify-center bg-primary-container text-on-primary-container rounded-xl px-4 py-1 scale-90 transition-transform duration-200">
<span class="material-symbols-outlined" data-icon="add_circle">add_circle</span>
<span class="font-label-md text-label-md">New Offer</span>
</div>
<div class="flex flex-col items-center justify-center text-on-surface-variant hover:bg-surface-container-high transition-colors">
<span class="material-symbols-outlined" data-icon="history">history</span>
<span class="font-label-md text-label-md">History</span>
</div>
<div class="flex flex-col items-center justify-center text-on-surface-variant hover:bg-surface-container-high transition-colors">
<span class="material-symbols-outlined" data-icon="person">person</span>
<span class="font-label-md text-label-md">Account</span>
</div>
</nav>
<!-- Footer -->
<footer class="hidden md:flex flex-col items-center justify-center w-full py-8 px-margin-desktop mt-auto bg-surface-container-low dark:bg-surface-dim border-t border-outline-variant">
<h3 class="font-headline-sm text-headline-sm text-primary mb-2">OfferGen AI</h3>
<p class="font-body-md text-body-md text-on-surface-variant mb-4">© 2024 OfferGen AI. All rights reserved. Built for high-conversion sales.</p>
<div class="flex gap-6">
<a class="font-body-md text-body-md text-on-surface-variant hover:text-primary hover:underline transition-all" href="#">Terms of Service</a>
<a class="font-body-md text-body-md text-on-surface-variant hover:text-primary hover:underline transition-all" href="#">Privacy Policy</a>
<a class="font-body-md text-body-md text-on-surface-variant hover:text-primary hover:underline transition-all" href="#">Contact Support</a>
</div>
</footer>
</body></html>

<!-- Design System -->
<!DOCTYPE html>

<html lang="pt-BR"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@600;700&amp;family=Open+Sans:wght@400;600&amp;family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<style>
        .material-symbols-outlined {
            font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 48;
        }
        .offer-seal {
            transform: rotate(-5deg);
        }
    </style>
<script id="tailwind-config">
        tailwind.config = {
          darkMode: "class",
          theme: {
            extend: {
              "colors": {
                      "on-error": "#ffffff",
                      "error": "#ba1a1a",
                      "tertiary-fixed-dim": "#b6d170",
                      "outline-variant": "#c4c6d2",
                      "on-secondary-container": "#003c88",
                      "on-primary-container": "#7792d5",
                      "on-error-container": "#93000a",
                      "primary-fixed-dim": "#b1c5ff",
                      "on-surface": "#071c33",
                      "secondary-container": "#82aafe",
                      "on-primary-fixed": "#001946",
                      "surface-light": "#e2e4e5",
                      "on-background": "#071c33",
                      "text-on-primary": "#ffffff",
                      "surface-variant": "#d3e4ff",
                      "surface": "#f8f9ff",
                      "on-primary": "#ffffff",
                      "on-tertiary-fixed-variant": "#3a4d00",
                      "on-tertiary": "#ffffff",
                      "outline": "#747781",
                      "inverse-primary": "#b1c5ff",
                      "surface-container": "#e6eeff",
                      "inverse-surface": "#1e3149",
                      "surface-tint": "#415c9c",
                      "surface-container-highest": "#d3e4ff",
                      "on-surface-variant": "#444650",
                      "on-tertiary-fixed": "#151f00",
                      "surface-container-high": "#dce9ff",
                      "on-secondary-fixed": "#001a42",
                      "background": "#f8f9ff",
                      "error-container": "#ffdad6",
                      "on-tertiary-container": "#839c42",
                      "on-primary-fixed-variant": "#284483",
                      "on-secondary": "#ffffff",
                      "on-secondary-fixed-variant": "#0d4491",
                      "secondary-fixed-dim": "#aec6ff",
                      "inverse-on-surface": "#eaf1ff",
                      "tertiary-container": "#233000",
                      "action-green": "#738b33",
                      "tertiary": "#121a00",
                      "surface-container-lowest": "#ffffff",
                      "surface-container-low": "#eff4ff",
                      "surface-bright": "#f8f9ff",
                      "tertiary-fixed": "#d2ed89",
                      "primary-container": "#022866",
                      "surface-dim": "#c8dbfa",
                      "primary-fixed": "#dae2ff",
                      "text-on-secondary": "#ffffff",
                      "primary": "#00153e",
                      "surface-white": "#ffffff",
                      "secondary-fixed": "#d8e2ff",
                      "secondary": "#305cab"
              },
              "borderRadius": {
                      "DEFAULT": "0.25rem",
                      "lg": "0.5rem",
                      "xl": "0.75rem",
                      "full": "9999px"
              },
              "spacing": {
                      "lg": "1.5rem",
                      "gutter": "1rem",
                      "md": "1rem",
                      "margin-mobile": "1rem",
                      "xl": "2rem",
                      "margin-desktop": "2.5rem",
                      "xs": "0.25rem",
                      "sm": "0.5rem"
              },
              "fontFamily": {
                      "body-md": ["Open Sans"],
                      "body-lg": ["Open Sans"],
                      "headline-sm": ["Montserrat"],
                      "display-lg": ["Montserrat"],
                      "headline-md": ["Montserrat"],
                      "label-md": ["Open Sans"],
                      "display-lg-mobile": ["Montserrat"],
                      "button-text": ["Montserrat"]
              },
              "fontSize": {
                      "body-md": ["14px", {"lineHeight": "1.6", "fontWeight": "400"}],
                      "body-lg": ["16px", {"lineHeight": "1.6", "fontWeight": "400"}],
                      "headline-sm": ["20px", {"lineHeight": "1.4", "fontWeight": "600"}],
                      "display-lg": ["40px", {"lineHeight": "1.2", "fontWeight": "700"}],
                      "headline-md": ["24px", {"lineHeight": "1.3", "fontWeight": "700"}],
                      "label-md": ["12px", {"lineHeight": "1.4", "letterSpacing": "0.02em", "fontWeight": "600"}],
                      "display-lg-mobile": ["32px", {"lineHeight": "1.2", "fontWeight": "700"}],
                      "button-text": ["14px", {"lineHeight": "1", "letterSpacing": "0.05em", "fontWeight": "700"}]
              }
            },
          },
        }
      </script>
</head>
<body class="bg-background text-on-background font-body-md min-h-screen flex flex-col">
<!-- TopAppBar -->
<header class="bg-primary dark:bg-primary-container text-on-primary dark:text-on-primary-container docked full-width top-0 bg-gradient-to-r from-secondary to-primary shadow-md shadow-primary/20 sticky z-50">
<div class="flex justify-between items-center w-full px-margin-mobile md:px-margin-desktop py-4">
<h1 class="font-display-lg text-display-lg-mobile text-text-on-primary tracking-tight">OfferGen AI</h1>
<nav class="hidden md:flex gap-xl">
<a class="font-label-md text-label-md text-on-primary border-b-2 border-action-green pb-1 transition-colors" href="#">Generate</a>
<a class="font-label-md text-label-md text-on-primary/70 hover:text-on-primary transition-colors" href="#">History</a>
<a class="font-label-md text-label-md text-on-primary/70 hover:text-on-primary transition-colors" href="#">Pricing</a>
</nav>
<div class="flex gap-md">
<button class="material-symbols-outlined p-2 rounded-full hover:bg-primary-fixed-dim/10 transition-colors active:scale-95 duration-150" data-icon="settings">settings</button>
<button class="material-symbols-outlined p-2 rounded-full hover:bg-primary-fixed-dim/10 transition-colors active:scale-95 duration-150" data-icon="account_circle">account_circle</button>
</div>
</div>
</header>
<main class="flex-grow">
<!-- Hero Section -->
<section class="relative overflow-hidden bg-gradient-to-b from-primary to-secondary pt-16 pb-24 px-margin-mobile">
<div class="max-w-4xl mx-auto text-center relative z-10">
<h2 class="font-display-lg text-display-lg-mobile text-white mb-sm">Gere Ofertas que Convertem</h2>
<p class="font-body-lg text-white/80 mb-xl max-w-2xl mx-auto">Transforme qualquer link de produto em uma oferta irresistível para WhatsApp e Redes Sociais em segundos.</p>
<div class="bg-white/10 backdrop-blur-md p-2 rounded-xl flex flex-col md:flex-row gap-2 shadow-xl border border-white/20">
<div class="flex-grow relative">
<span class="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-primary/50" data-icon="link">link</span>
<input class="w-full pl-12 pr-4 py-4 rounded-lg border-none focus:ring-2 focus:ring-action-green bg-white text-on-surface font-body-md" placeholder="Cole o link do produto aqui..." type="text"/>
</div>
<button class="bg-action-green text-white font-button-text text-button-text px-8 py-4 rounded-lg shadow-[0_4px_0_#5a6d28] hover:translate-y-[1px] hover:shadow-[0_3px_0_#5a6d28] active:translate-y-[4px] active:shadow-none transition-all flex items-center justify-center gap-2">
                        GERAR OFERTA
                        <span class="material-symbols-outlined" data-icon="auto_awesome">auto_awesome</span>
</button>
</div>
</div>
<!-- Background Elements -->
<div class="absolute -top-10 -right-10 opacity-20">
<span class="material-symbols-outlined text-[200px] text-white" data-icon="shopping_cart" data-weight="fill" style="font-variation-settings: 'FILL' 1;">shopping_cart</span>
</div>
<div class="absolute -bottom-20 -left-10 opacity-20">
<span class="material-symbols-outlined text-[150px] text-white" data-icon="sell" data-weight="fill" style="font-variation-settings: 'FILL' 1;">sell</span>
</div>
</section>
<!-- Bento Grid / Recent Offers -->
<section class="px-margin-mobile md:px-margin-desktop py-xl max-w-7xl mx-auto -mt-12 relative z-20">
<div class="flex justify-between items-end mb-lg">
<div>
<h3 class="font-headline-md text-headline-md text-on-surface">Ofertas Recentes</h3>
<p class="font-body-md text-on-surface-variant">Seu histórico de conversões em tempo real</p>
</div>
<button class="text-secondary font-label-md hover:underline flex items-center gap-1">
                    Ver Tudo <span class="material-symbols-outlined text-sm" data-icon="arrow_forward">arrow_forward</span>
</button>
</div>
<div class="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-gutter">
<!-- Card 1 (Large Feature) -->
<div class="md:col-span-2 lg:col-span-2 bg-white rounded-xl border border-outline-variant/30 shadow-md p-md flex flex-col md:flex-row gap-lg hover:shadow-xl transition-shadow group">
<div class="w-full md:w-1/2 aspect-square rounded-lg overflow-hidden relative bg-surface-container-low">
<img class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" data-alt="A professional product photograph of a modern white top-loading washing machine presented against a clean, minimalist studio background. The lighting is soft and even, highlighting the sleek textures and premium build quality. The overall aesthetic is bright and high-key, perfectly aligning with a modern commercial light-mode UI design focused on household appliances." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBU8OvP_eCAu5Oh1A0zvl1w0N0GOeU3hkaBvCMbqLFpIZlaCayK8_9x8ALvOrTVXm7RVqTf3w7HHOaf0y9H7xYVB9iXpQsYnXwn7M0HMfItTJ47xQV_5RmJQVDUasKJ1QY021Gcl5rAZ_Db9mbGaoXsGbLIuDF5X0TrRmVLnFq45CzaGRRlGgVzBghUDqcgmGacMMSv00x1bwsfIT_naZwBsGYbxA5ePe56Je3_05tysfvKO2sG1SZRfkI-LMcU5GMtepA84X1Y48I2"/>
<div class="offer-seal absolute top-4 right-4 bg-action-green text-white font-button-text text-label-md px-3 py-1 rounded-full shadow-lg">
                            -20% OFF
                        </div>
</div>
<div class="flex-grow flex flex-col justify-between py-2">
<div>
<span class="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-surface-container text-secondary font-label-md text-[10px] mb-2">
<span class="material-symbols-outlined text-sm" data-icon="bolt">bolt</span> ALTA CONVERSÃO
                            </span>
<h4 class="font-headline-sm text-headline-sm text-on-surface mb-1">Tanquinho Colormaq 10kg</h4>
<p class="font-body-md text-on-surface-variant line-through text-xs">De R$ 611,90</p>
<p class="font-headline-md text-primary">Por R$ 499,90</p>
<p class="font-body-md text-action-green font-bold">10x sem juros no cartão 🤩</p>
</div>
<div class="flex gap-2 mt-4">
<button class="flex-grow bg-primary text-white font-button-text py-3 rounded-lg hover:bg-secondary transition-colors">Copiar Link</button>
<button class="p-3 bg-surface-container rounded-lg text-primary hover:bg-surface-variant transition-colors">
<span class="material-symbols-outlined" data-icon="share">share</span>
</button>
</div>
</div>
</div>
<!-- Card 2 -->
<div class="bg-white rounded-xl border border-outline-variant/30 shadow-md p-md flex flex-col hover:shadow-xl transition-shadow group">
<div class="aspect-square rounded-lg overflow-hidden bg-surface-container-low mb-md">
<img class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" data-alt="A minimalist studio product shot of a high-end designer wristwatch resting on a clean white surface. The watch features a dark leather strap and a polished silver casing, illuminated by soft, diffused side-lighting that creates gentle shadows. The mood is sophisticated and luxurious, using a crisp color palette typical of premium e-commerce design systems." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCmgwhmdUU1b_-kBcPIBQ7XHVGYsY2FELQY7sXiYaCcuyltZ_ohvzPt66TLjje81AuJzRdI7RqSE2uK21g-t0P5wCk_EaKibPH7lbadFl1YNTGQmiKaHsQ74Lnzv9wxMmugBBut1PsSJUdPI1BNCoutNICvOUashFei9Dff3cbjju6nCgX1L5XKBXHZMtDu-QntQ_Q4IW_K_YqnGZ1KPE6GpmQegKVSIb360dIuaA2QcTdNHfjv0oJwb04_j8sW1uPZZ04jCfyAY4Fq"/>
</div>
<h4 class="font-headline-sm text-headline-sm text-on-surface mb-1 truncate">Relógio Smart Premium</h4>
<p class="font-headline-md text-primary mb-2">R$ 1.299,00</p>
<div class="flex items-center gap-2 mb-md">
<span class="w-2 h-2 rounded-full bg-action-green"></span>
<span class="font-label-md text-on-surface-variant text-[10px]">Ativo no Canal</span>
</div>
<button class="w-full border-2 border-primary text-primary font-button-text py-2 rounded-lg hover:bg-primary/5 transition-colors">Detalhes</button>
</div>
<!-- Card 3 -->
<div class="bg-white rounded-xl border border-outline-variant/30 shadow-md p-md flex flex-col hover:shadow-xl transition-shadow group">
<div class="aspect-square rounded-lg overflow-hidden bg-surface-container-low mb-md relative">
<img class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" data-alt="Modern wireless over-ear headphones in a sleek matte black finish, centered on a bright, minimalist white background. The lighting emphasizes the smooth curves and premium materials of the product. The overall visual style is tech-focused and clean, suitable for a professional sales-oriented UI that values clarity and high-quality presentation." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDe-CT4T10wk6LjqLQra3-OTfq-M_Wmd1WQ6F-jshqBBTAlcdCjbW3Mp3OULkLJUoIEQADnDucLXpFp-iwPA1z0PZVRy2MbEc4DEmTURbv_4m7u3Fjtllv84NIrBY-ERyTcW69od-Fw5mo01G23EFF9DToOBfw5cIXecbh8Q_hwqWwBP3J9JctNrtC7NiQEyofjQRnSANae9ahwxSdP6Nr57ORz9Qi07H37cFjTOQnV3qx1CCTZMB7Jm8pTlCusYhevPyd5Qb25JY0T"/>
<div class="absolute inset-0 bg-primary/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
<span class="material-symbols-outlined text-white text-4xl" data-icon="visibility">visibility</span>
</div>
</div>
<h4 class="font-headline-sm text-headline-sm text-on-surface mb-1 truncate">Fone Noise Cancelling</h4>
<p class="font-headline-md text-primary mb-2">R$ 849,90</p>
<div class="flex items-center gap-2 mb-md">
<span class="w-2 h-2 rounded-full bg-outline"></span>
<span class="font-label-md text-on-surface-variant text-[10px]">Pausado</span>
</div>
<button class="w-full border-2 border-primary text-primary font-button-text py-2 rounded-lg hover:bg-primary/5 transition-colors">Detalhes</button>
</div>
</div>
</section>
<!-- Stats Section -->
<section class="px-margin-mobile md:px-margin-desktop py-xl bg-surface-container-low">
<div class="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-md text-center">
<div class="p-lg bg-white rounded-xl shadow-sm border border-outline-variant/20">
<span class="material-symbols-outlined text-primary text-3xl mb-2" data-icon="ads_click">ads_click</span>
<p class="font-display-lg text-primary text-headline-md">1.2k</p>
<p class="font-label-md text-on-surface-variant">Cliques Hoje</p>
</div>
<div class="p-lg bg-white rounded-xl shadow-sm border border-outline-variant/20">
<span class="material-symbols-outlined text-action-green text-3xl mb-2" data-icon="trending_up" data-weight="fill" style="font-variation-settings: 'FILL' 1;">trending_up</span>
<p class="font-display-lg text-action-green text-headline-md">+15%</p>
<p class="font-label-md text-on-surface-variant">Taxa de Conversão</p>
</div>
<div class="p-lg bg-white rounded-xl shadow-sm border border-outline-variant/20">
<span class="material-symbols-outlined text-secondary text-3xl mb-2" data-icon="shopping_bag">shopping_bag</span>
<p class="font-display-lg text-secondary text-headline-md">45</p>
<p class="font-label-md text-on-surface-variant">Vendas Geradas</p>
</div>
<div class="p-lg bg-white rounded-xl shadow-sm border border-outline-variant/20">
<span class="material-symbols-outlined text-primary text-3xl mb-2" data-icon="history_edu">history_edu</span>
<p class="font-display-lg text-primary text-headline-md">248</p>
<p class="font-label-md text-on-surface-variant">Ofertas Totais</p>
</div>
</div>
</section>
</main>
<!-- Footer -->
<footer class="bg-surface-container-low dark:bg-surface-dim text-on-surface-variant border-t border-outline-variant mt-auto">
<div class="hidden md:flex flex-col items-center justify-center w-full py-8 px-margin-desktop">
<div class="flex gap-xl mb-4">
<a class="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-all hover:underline" href="#">Terms of Service</a>
<a class="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-all hover:underline" href="#">Privacy Policy</a>
<a class="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-all hover:underline" href="#">Contact Support</a>
</div>
<div class="font-headline-sm text-headline-sm text-primary mb-2">OfferGen AI</div>
<p class="font-body-md text-body-md text-on-surface-variant opacity-80">© 2024 OfferGen AI. All rights reserved. Built for high-conversion sales.</p>
</div>
</footer>
<!-- BottomNavBar (Mobile only) -->
<nav class="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 py-2 md:hidden bg-surface-container-lowest dark:bg-inverse-surface border-t border-outline-variant/30 shadow-[0_-4px_10px_rgba(0,0,0,0.05)] rounded-t-xl">
<a class="flex flex-col items-center justify-center bg-primary-container text-on-primary-container rounded-xl px-4 py-1 scale-90 transition-transform duration-200" href="#">
<span class="material-symbols-outlined" data-icon="add_circle">add_circle</span>
<span class="font-label-md text-label-md">New Offer</span>
</a>
<a class="flex flex-col items-center justify-center text-on-surface-variant hover:bg-surface-container-high transition-colors" href="#">
<span class="material-symbols-outlined" data-icon="history">history</span>
<span class="font-label-md text-label-md">History</span>
</a>
<a class="flex flex-col items-center justify-center text-on-surface-variant hover:bg-surface-container-high transition-colors" href="#">
<span class="material-symbols-outlined" data-icon="person">person</span>
<span class="font-label-md text-label-md">Account</span>
</a>
</nav>
</body></html>

<!-- Editor de Mensagem WhatsApp -->
<!DOCTYPE html>

<html class="light" lang="pt-BR"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>OfferGen AI - Histórico de Ofertas</title>
<!-- Material Symbols -->
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<!-- Google Fonts -->
<link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@600;700;800&amp;family=Open+Sans:wght@400;600;700&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<script id="tailwind-config">
      tailwind.config = {
        darkMode: "class",
        theme: {
          extend: {
            "colors": {
                    "on-error": "#ffffff",
                    "error": "#ba1a1a",
                    "tertiary-fixed-dim": "#b6d170",
                    "outline-variant": "#c4c6d2",
                    "on-secondary-container": "#003c88",
                    "on-primary-container": "#7792d5",
                    "on-error-container": "#93000a",
                    "primary-fixed-dim": "#b1c5ff",
                    "on-surface": "#071c33",
                    "secondary-container": "#82aafe",
                    "on-primary-fixed": "#001946",
                    "surface-light": "#e2e4e5",
                    "on-background": "#071c33",
                    "text-on-primary": "#ffffff",
                    "surface-variant": "#d3e4ff",
                    "surface": "#f8f9ff",
                    "on-primary": "#ffffff",
                    "on-tertiary-fixed-variant": "#3a4d00",
                    "on-tertiary": "#ffffff",
                    "outline": "#747781",
                    "inverse-primary": "#b1c5ff",
                    "surface-container": "#e6eeff",
                    "inverse-surface": "#1e3149",
                    "surface-tint": "#415c9c",
                    "surface-container-highest": "#d3e4ff",
                    "on-surface-variant": "#444650",
                    "on-tertiary-fixed": "#151f00",
                    "surface-container-high": "#dce9ff",
                    "on-secondary-fixed": "#001a42",
                    "background": "#f8f9ff",
                    "error-container": "#ffdad6",
                    "on-tertiary-container": "#839c42",
                    "on-primary-fixed-variant": "#284483",
                    "on-secondary": "#ffffff",
                    "on-secondary-fixed-variant": "#0d4491",
                    "secondary-fixed-dim": "#aec6ff",
                    "inverse-on-surface": "#eaf1ff",
                    "tertiary-container": "#233000",
                    "action-green": "#738b33",
                    "tertiary": "#121a00",
                    "surface-container-lowest": "#ffffff",
                    "surface-container-low": "#eff4ff",
                    "surface-bright": "#f8f9ff",
                    "tertiary-fixed": "#d2ed89",
                    "primary-container": "#022866",
                    "surface-dim": "#c8dbfa",
                    "primary-fixed": "#dae2ff",
                    "text-on-secondary": "#ffffff",
                    "primary": "#00153e",
                    "surface-white": "#ffffff",
                    "secondary-fixed": "#d8e2ff",
                    "secondary": "#305cab"
            },
            "borderRadius": {
                    "DEFAULT": "0.25rem",
                    "lg": "0.5rem",
                    "xl": "0.75rem",
                    "full": "9999px"
            },
            "spacing": {
                    "lg": "1.5rem",
                    "gutter": "1rem",
                    "md": "1rem",
                    "margin-mobile": "1rem",
                    "xl": "2rem",
                    "margin-desktop": "2.5rem",
                    "xs": "0.25rem",
                    "sm": "0.5rem"
            },
            "fontFamily": {
                    "body-md": ["Open Sans"],
                    "body-lg": ["Open Sans"],
                    "headline-sm": ["Montserrat"],
                    "display-lg": ["Montserrat"],
                    "headline-md": ["Montserrat"],
                    "label-md": ["Open Sans"],
                    "display-lg-mobile": ["Montserrat"],
                    "button-text": ["Montserrat"]
            },
            "fontSize": {
                    "body-md": ["14px", {"lineHeight": "1.6", "fontWeight": "400"}],
                    "body-lg": ["16px", {"lineHeight": "1.6", "fontWeight": "400"}],
                    "headline-sm": ["20px", {"lineHeight": "1.4", "fontWeight": "600"}],
                    "display-lg": ["40px", {"lineHeight": "1.2", "fontWeight": "700"}],
                    "headline-md": ["24px", {"lineHeight": "1.3", "fontWeight": "700"}],
                    "label-md": ["12px", {"lineHeight": "1.4", "letterSpacing": "0.02em", "fontWeight": "600"}],
                    "display-lg-mobile": ["32px", {"lineHeight": "1.2", "fontWeight": "700"}],
                    "button-text": ["14px", {"lineHeight": "1", "letterSpacing": "0.05em", "fontWeight": "700"}]
            }
          },
        },
      }
    </script>
<style>
        .material-symbols-outlined {
            font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
        }
        .bg-mesh-gradient {
            background: radial-gradient(at 0% 0%, #00153e 0px, transparent 50%),
                        radial-gradient(at 100% 0%, #305cab 0px, transparent 50%),
                        radial-gradient(at 100% 100%, #022866 0px, transparent 50%);
            background-color: #f8f9ff;
        }
        .glass-card {
            background: rgba(255, 255, 255, 0.9);
            backdrop-filter: blur(8px);
            border: 1px solid rgba(226, 228, 229, 0.5);
        }
    </style>
</head>
<body class="bg-background min-h-screen flex flex-col font-body-md text-on-background">
<!-- TopAppBar -->
<header class="bg-primary shadow-md shadow-primary/20 docked full-width top-0 z-50 flex justify-between items-center w-full px-margin-mobile md:px-margin-desktop py-4 bg-gradient-to-r from-secondary to-primary">
<div class="flex items-center gap-4">
<h1 class="font-display-lg text-display-lg-mobile text-text-on-primary tracking-tight">OfferGen AI</h1>
</div>
<nav class="hidden md:flex items-center gap-8">
<a class="font-label-md text-label-md text-on-primary/70 hover:text-on-primary transition-colors" href="#">Generate</a>
<a class="font-label-md text-label-md text-on-primary border-b-2 border-action-green pb-1" href="#">History</a>
<a class="font-label-md text-label-md text-on-primary/70 hover:text-on-primary transition-colors" href="#">Pricing</a>
</nav>
<div class="flex items-center gap-4 text-on-primary">
<span class="material-symbols-outlined hover:bg-primary-fixed-dim/10 transition-colors p-2 rounded-full cursor-pointer" data-icon="account_circle">account_circle</span>
<span class="material-symbols-outlined hover:bg-primary-fixed-dim/10 transition-colors p-2 rounded-full cursor-pointer" data-icon="settings">settings</span>
</div>
</header>
<main class="flex-grow w-full max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop py-8 md:py-12">
<!-- Dashboard Header & Stats -->
<div class="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
<div>
<h2 class="font-headline-md text-headline-md text-primary mb-2">Histórico de Ofertas</h2>
<p class="font-body-md text-body-md text-on-surface-variant">Analise o desempenho e recupere suas promoções geradas.</p>
</div>
<div class="flex gap-4">
<div class="glass-card rounded-xl p-4 shadow-sm flex items-center gap-3">
<div class="bg-primary-container text-on-primary-container p-2 rounded-lg">
<span class="material-symbols-outlined" data-icon="trending_up">trending_up</span>
</div>
<div>
<p class="font-label-md text-label-md text-on-surface-variant">Total Gerado</p>
<p class="font-headline-sm text-headline-sm text-primary">1,284</p>
</div>
</div>
<div class="glass-card rounded-xl p-4 shadow-sm flex items-center gap-3">
<div class="bg-action-green/20 text-action-green p-2 rounded-lg">
<span class="material-symbols-outlined" data-icon="shopping_cart">shopping_cart</span>
</div>
<div>
<p class="font-label-md text-label-md text-on-surface-variant">Conversão</p>
<p class="font-headline-sm text-headline-sm text-action-green">12.4%</p>
</div>
</div>
</div>
</div>
<!-- Bento Grid Layout for History -->
<div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
<!-- Filter & Search Panel -->
<aside class="lg:col-span-3 space-y-6">
<div class="glass-card rounded-xl p-6 shadow-sm">
<h3 class="font-label-md text-label-md text-primary uppercase tracking-wider mb-4">Filtrar Histórico</h3>
<div class="space-y-4">
<div>
<label class="font-label-md text-label-md text-on-surface-variant block mb-2">Período</label>
<select class="w-full bg-surface-container-lowest border-outline-variant rounded-lg p-2 font-body-md text-on-surface">
<option>Últimos 7 dias</option>
<option>Últimos 30 dias</option>
<option>Este mês</option>
</select>
</div>
<div>
<label class="font-label-md text-label-md text-on-surface-variant block mb-2">Canal</label>
<div class="flex flex-wrap gap-2">
<span class="px-3 py-1 bg-primary text-on-primary rounded-full font-label-md text-label-md cursor-pointer">WhatsApp</span>
<span class="px-3 py-1 bg-surface-light text-on-surface-variant rounded-full font-label-md text-label-md cursor-pointer hover:bg-surface-variant transition-colors">Telegram</span>
<span class="px-3 py-1 bg-surface-light text-on-surface-variant rounded-full font-label-md text-label-md cursor-pointer hover:bg-surface-variant transition-colors">Instagram</span>
</div>
</div>
</div>
</div>
<div class="relative group">
<div class="absolute inset-y-0 left-3 flex items-center pointer-events-none text-on-surface-variant">
<span class="material-symbols-outlined" data-icon="search">search</span>
</div>
<input class="w-full bg-white border-outline-variant rounded-xl pl-10 pr-4 py-3 shadow-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all" placeholder="Buscar produto..." type="text"/>
</div>
</aside>
<!-- Main History Table Area -->
<div class="lg:col-span-9">
<div class="glass-card rounded-xl overflow-hidden shadow-md">
<div class="overflow-x-auto">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-surface-container-high border-b border-outline-variant/30">
<th class="px-6 py-4 font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">Produto</th>
<th class="px-6 py-4 font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">Data</th>
<th class="px-6 py-4 font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">Preço (R$)</th>
<th class="px-6 py-4 font-label-md text-label-md text-on-surface-variant uppercase tracking-wider text-center">Status</th>
<th class="px-6 py-4 font-label-md text-label-md text-on-surface-variant uppercase tracking-wider text-right">Ações</th>
</tr>
</thead>
<tbody class="divide-y divide-outline-variant/20">
<!-- Row 1 -->
<tr class="hover:bg-surface-container-low transition-colors group">
<td class="px-6 py-4">
<div class="flex items-center gap-3">
<div class="h-12 w-12 rounded-lg bg-white overflow-hidden flex-shrink-0 border border-outline-variant/30 p-1">
<img class="h-full w-full object-contain" data-alt="A clean, white top-loading washing machine isolated on a pure white background. The studio lighting is soft and neutral, highlighting the glossy plastic surface and gray control panel. The image reflects a modern, high-conversion product shot for e-commerce within a professional sales platform UI." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCa1QCtlkCKy67Z2IcpCTSdubBf5nmrPj6kd43uocIHEOXc_flVbs1uS1nT8VsIal_BLRj0rlXOxwmnB36vZf__mXITN0nHrDFmLFsW_MHCEBnvJHOyK0k_TM-ZLGQL21W0IXJ1haHfmXje31Uo-FnA58aAzjot0rpjfGXr4tYSHfVMVlKT3Bze05-egcdvwugVYZjM3bY8lNaUanyvPyS09FNyHXK8hXdADGojtW9V40sRRPE-qvBMpGryIKnEEHPvF5o2Ew_sbQ9V"/>
</div>
<div>
<p class="font-label-md text-label-md text-primary">Tanquinho Colormaq 10kg</p>
<span class="text-[10px] text-on-surface-variant bg-surface-variant/50 px-1.5 py-0.5 rounded">SKU: COL-10-BR</span>
</div>
</div>
</td>
<td class="px-6 py-4 font-body-md text-body-md text-on-surface-variant">Hoje, 14:32</td>
<td class="px-6 py-4 font-label-md text-label-md text-primary">499,90</td>
<td class="px-6 py-4 text-center">
<span class="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-action-green/10 text-action-green">ATIVO</span>
</td>
<td class="px-6 py-4 text-right">
<div class="flex justify-end gap-2">
<button class="p-2 hover:bg-primary-container/20 rounded-lg text-primary transition-all active:scale-95">
<span class="material-symbols-outlined text-[20px]" data-icon="refresh">refresh</span>
</button>
<button class="p-2 hover:bg-primary-container/20 rounded-lg text-primary transition-all active:scale-95">
<span class="material-symbols-outlined text-[20px]" data-icon="content_copy">content_copy</span>
</button>
</div>
</td>
</tr>
<!-- Row 2 -->
<tr class="hover:bg-surface-container-low transition-colors group">
<td class="px-6 py-4">
<div class="flex items-center gap-3">
<div class="h-12 w-12 rounded-lg bg-white overflow-hidden flex-shrink-0 border border-outline-variant/30 p-1">
<img class="h-full w-full object-contain" data-alt="A sleek black 4K Smart TV with thin bezels, showing a vibrant nature documentary on the screen. The product is captured with high-fidelity studio lighting against a clean background, conveying premium quality and technological advancement. The aesthetic matches a vibrant e-commerce interface using blue and green accents." src="https://lh3.googleusercontent.com/aida-public/AB6AXuB2dbALWVDjuxmYJLNrXEKf_4FXoTgMuv5nvf0G6NB_Wz3J3x2OvN4Ae5XfJY6J9rtyY6uoxBcX33DHHAjcEb7VlGXPzNuLtqiNs4jsjxbLJqXmDMoyS_EHSl6q3gRDS7uv0MKufQb0kWsu59Z62nwUj1wivXKI4mhvKORil8bx6Y1uyllO8ihLmZYs7Dqc_8UgBOsQTKy20MIIdsciVvYp4oZ5BP8CNP1psujMKz-meKPPNZRrMJ_T6A23YnVQHvetdR2UcgwqHK3q"/>
</div>
<div>
<p class="font-label-md text-label-md text-primary">Smart TV 55" 4K Crystal</p>
<span class="text-[10px] text-on-surface-variant bg-surface-variant/50 px-1.5 py-0.5 rounded">SKU: SAM-55-4K</span>
</div>
</div>
</td>
<td class="px-6 py-4 font-body-md text-body-md text-on-surface-variant">Ontem, 09:15</td>
<td class="px-6 py-4 font-label-md text-label-md text-primary">2.450,00</td>
<td class="px-6 py-4 text-center">
<span class="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-outline-variant/20 text-on-surface-variant">EXPIRADO</span>
</td>
<td class="px-6 py-4 text-right">
<div class="flex justify-end gap-2">
<button class="p-2 hover:bg-primary-container/20 rounded-lg text-primary transition-all active:scale-95">
<span class="material-symbols-outlined text-[20px]" data-icon="refresh">refresh</span>
</button>
<button class="p-2 hover:bg-primary-container/20 rounded-lg text-primary transition-all active:scale-95">
<span class="material-symbols-outlined text-[20px]" data-icon="content_copy">content_copy</span>
</button>
</div>
</td>
</tr>
<!-- Row 3 -->
<tr class="hover:bg-surface-container-low transition-colors group">
<td class="px-6 py-4">
<div class="flex items-center gap-3">
<div class="h-12 w-12 rounded-lg bg-white overflow-hidden flex-shrink-0 border border-outline-variant/30 p-1">
<img class="h-full w-full object-contain" data-alt="A classic leather strap wristwatch with a metallic finish, presented as a luxury consumer item. The lighting creates elegant reflections on the watch face, suggesting trustworthiness and authority. The product photograph is staged for a vibrant sales environment, aligning with deep corporate blues and high-energy green action buttons." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAM3lPIX3OYLrcY1bIJGrIzIqjLa0V6QHDCXfJq0ULrIV6Me8Q-kFYv0rF6Y2kPfBm0vIgjKEAKUAyUgMevaJlm1sslzLxSn_qBEbcZzi2PnL1Czc5YGkc3MlY1Tzdk4nauXFjiAXG64YPyHWQJCWO4flwjY8Ct77-Y8wYGKuED--WwuJOVVBFVIBKDFJS25-YtDC09CR5YbigTT6otiAFfzUPdSDK4EaUcfcYoMWwFCxpBgIO3-6WC4ghRsmvjRYFzsho4FeryEesv"/>
</div>
<div>
<p class="font-label-md text-label-md text-primary">Relógio Classic Leather</p>
<span class="text-[10px] text-on-surface-variant bg-surface-variant/50 px-1.5 py-0.5 rounded">SKU: WAT-LEA-BR</span>
</div>
</div>
</td>
<td class="px-6 py-4 font-body-md text-body-md text-on-surface-variant">22 Jun, 18:40</td>
<td class="px-6 py-4 font-label-md text-label-md text-primary">189,00</td>
<td class="px-6 py-4 text-center">
<span class="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-action-green/10 text-action-green">ATIVO</span>
</td>
<td class="px-6 py-4 text-right">
<div class="flex justify-end gap-2">
<button class="p-2 hover:bg-primary-container/20 rounded-lg text-primary transition-all active:scale-95">
<span class="material-symbols-outlined text-[20px]" data-icon="refresh">refresh</span>
</button>
<button class="p-2 hover:bg-primary-container/20 rounded-lg text-primary transition-all active:scale-95">
<span class="material-symbols-outlined text-[20px]" data-icon="content_copy">content_copy</span>
</button>
</div>
</td>
</tr>
</tbody>
</table>
</div>
<!-- Pagination -->
<div class="px-6 py-4 bg-surface-container-low flex justify-between items-center border-t border-outline-variant/30">
<p class="font-label-md text-label-md text-on-surface-variant">Mostrando 1-10 de 1,284 ofertas</p>
<div class="flex gap-2">
<button class="p-1 border border-outline-variant rounded hover:bg-white transition-colors">
<span class="material-symbols-outlined text-[20px]" data-icon="chevron_left">chevron_left</span>
</button>
<button class="p-1 bg-primary text-on-primary rounded font-label-md text-label-md w-8 h-8 flex items-center justify-center">1</button>
<button class="p-1 border border-outline-variant rounded hover:bg-white transition-colors font-label-md text-label-md w-8 h-8 flex items-center justify-center">2</button>
<button class="p-1 border border-outline-variant rounded hover:bg-white transition-colors font-label-md text-label-md w-8 h-8 flex items-center justify-center">3</button>
<button class="p-1 border border-outline-variant rounded hover:bg-white transition-colors">
<span class="material-symbols-outlined text-[20px]" data-icon="chevron_right">chevron_right</span>
</button>
</div>
</div>
</div>
</div>
</div>
</main>
<!-- BottomNavBar (Mobile only) -->
<nav class="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 py-2 md:hidden bg-surface-container-lowest dark:bg-inverse-surface border-t border-outline-variant/30 shadow-[0_-4px_10px_rgba(0,0,0,0.05)] rounded-t-xl">
<div class="flex flex-col items-center justify-center text-on-surface-variant hover:bg-surface-container-high px-4 py-1">
<span class="material-symbols-outlined" data-icon="add_circle">add_circle</span>
<span class="font-label-md text-label-md">New Offer</span>
</div>
<div class="flex flex-col items-center justify-center bg-primary-container text-on-primary-container rounded-xl px-4 py-1 scale-90 transition-transform duration-200">
<span class="material-symbols-outlined" data-icon="history">history</span>
<span class="font-label-md text-label-md">History</span>
</div>
<div class="flex flex-col items-center justify-center text-on-surface-variant hover:bg-surface-container-high px-4 py-1">
<span class="material-symbols-outlined" data-icon="person">person</span>
<span class="font-label-md text-label-md">Account</span>
</div>
</nav>
<!-- Footer (Desktop only) -->
<footer class="hidden md:flex flex-col items-center justify-center w-full py-8 px-margin-desktop mt-auto bg-surface-container-low dark:bg-surface-dim border-t border-outline-variant">
<div class="flex gap-8 mb-4">
<a class="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-all hover:underline" href="#">Terms of Service</a>
<a class="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-all hover:underline" href="#">Privacy Policy</a>
<a class="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-all hover:underline" href="#">Contact Support</a>
</div>
<p class="font-body-md text-body-md text-on-surface-variant opacity-80">© 2024 OfferGen AI. All rights reserved. Built for high-conversion sales.</p>
</footer>
</body></html>