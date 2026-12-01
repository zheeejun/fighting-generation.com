(function () {
    'use strict';
    var labels = {
        en: {
            'nav.news': 'News', 'nav.character': 'Character', 'nav.world': 'World', 'nav.gaming': 'Gaming',
            'index.all': 'News', 'index.news': 'Press', 'index.events': 'Event', 'index.system': 'System',
            'news.all': 'News', 'news.news': 'Press', 'news.events': 'Event', 'news.system': 'System',
            'breadcrumb.home': 'Home', 'breadcrumb.news': 'News', 'breadcrumb.privacy': 'Privacy policy',
            'footer.privacy_policy': 'Privacy Policy', 'footer.terms_of_service': 'Terms of service',
            'footer.rules_of_conduct': 'Rules of conduct', 'privacy.title': 'PRIVACY POLICY'
        },
        pt: {
            'nav.news': 'Notícias', 'nav.character': 'Personagens', 'nav.world': 'Mundo', 'nav.gaming': 'Jogabilidade',
            'index.all': 'Notícias', 'index.news': 'Imprensa', 'index.events': 'Eventos', 'index.system': 'Sistema',
            'news.all': 'Notícias', 'news.news': 'Imprensa', 'news.events': 'Eventos', 'news.system': 'Sistema',
            'breadcrumb.home': 'Início', 'breadcrumb.news': 'Notícias', 'breadcrumb.privacy': 'Política de privacidade',
            'footer.privacy_policy': 'Política de Privacidade', 'footer.terms_of_service': 'Termos de serviço',
            'footer.rules_of_conduct': 'Regras de conduta', 'privacy.title': 'POLÍTICA DE PRIVACIDADE',
            'index.world1': 'Entre no desafio de Shen Woo para obter itens de batalha. Quanto maior a dificuldade, melhores serão as recompensas. Eventos especiais podem oferecer bônus adicionais.',
            'index.world2': 'Entre nos desafios para obter itens de batalha. Supere dificuldades maiores para receber recompensas melhores e descobrir eventos especiais.',
            'index.world3': 'Teste a coordenação da sua equipe em quatro dificuldades: Normal, Elite, Difícil e Inferno. Quanto maior a dificuldade, melhores serão as recompensas.',
            'index.world4': 'Os Reinos Divinos abrem diariamente. Enfrente os desafios com diferentes equipes e aproveite as oportunidades diárias de obter bênçãos.'
        }
    };
    document.querySelectorAll('[data-i18n]').forEach(function (node) {
        var key = node.dataset.i18n.replace(/^\[html\]/, '');
        if (key.indexOf('index.world') === 0) labels.en[key] = node.textContent.trim();
    });
    function setLanguage(value) {
        var lang = value === 'en' ? 'en' : 'pt';
        document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
        try { localStorage.setItem('lang', lang); } catch (error) {}
        document.querySelectorAll('.langMenuLink').forEach(function (node) { node.textContent = lang === 'pt' ? 'Português' : 'English'; });
        document.querySelectorAll('[data-i18n]').forEach(function (node) {
            var key = node.dataset.i18n.replace(/^\[html\]/, '');
            if (labels[lang][key]) node.textContent = labels[lang][key];
        });
        document.dispatchEvent(new Event('languagechange'));
    }
    var saved;
    try { saved = localStorage.getItem('lang'); } catch (error) {}
    setLanguage(saved);
    document.querySelectorAll('.languageSel').forEach(function (node) {
        node.addEventListener('click', function (event) { event.preventDefault(); setLanguage(node.dataset.id); });
    });
    document.querySelectorAll('.navList[data-name]').forEach(function (node) {
        node.href = 'index.html#' + node.dataset.name;
        node.addEventListener('click', function (event) {
            var section = document.getElementById(node.dataset.name);
            if (!section) return;
            event.preventDefault();
            section.scrollIntoView({ behavior: 'smooth' });
            setTimeout(function () {
                document.querySelectorAll('.headerBarMenuBox, .headerBarMenuBtn').forEach(function (menu) { menu.classList.add('close'); });
            }, 0);
        });
    });
}());
