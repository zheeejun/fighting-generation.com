(function () {
    'use strict';
    var topics = [
        ['news', 'Welcome to the arena', 'Bem-vindo à arena'],
        ['events', 'Weekend team challenge', 'Desafio de equipes do fim de semana'],
        ['system', 'Scheduled maintenance preview', 'Prévia da manutenção programada'],
        ['news', 'Meet the fighters', 'Conheça os lutadores'],
        ['events', 'Daily login celebration', 'Celebração de login diário'],
        ['system', 'Battle balance preview', 'Prévia do equilíbrio de batalha'],
        ['news', 'Explore the Divine Realms', 'Explore os Reinos Divinos'],
        ['events', 'Training camp challenge', 'Desafio do campo de treinamento'],
        ['system', 'Interface improvements', 'Melhorias na interface'],
        ['news', 'Build your dream team', 'Monte sua equipe dos sonhos'],
        ['events', 'Community screenshot showcase', 'Mostra de capturas da comunidade'],
        ['system', 'Performance update preview', 'Prévia da atualização de desempenho'],
        ['news', 'Discover the world of fighters', 'Descubra o mundo dos lutadores'],
        ['events', 'Arena practice tournament', 'Torneio de treino da arena'],
        ['system', 'Account settings preview', 'Prévia das configurações da conta'],
        ['news', 'Beginner strategy guide', 'Guia de estratégia para iniciantes'],
        ['events', 'Team combo challenge', 'Desafio de combos em equipe'],
        ['system', 'Known issues preview', 'Prévia dos problemas conhecidos']
    ];
    var descriptions = {
        news: {
            en: 'Explore fighter lineups, team strategies, and the world of the arena in this sample announcement. Try different team combinations and discover how each fighter complements the others.',
            pt: 'Explore equipes de lutadores, estratégias e o mundo da arena neste anúncio de exemplo. Experimente diferentes combinações e descubra como cada lutador complementa os demais.'
        },
        events: {
            en: 'This sample event invites fighters to complete practice challenges together. Form a team, try a new combo, and compare your progress. Dates, rewards, and participation details are fictional.',
            pt: 'Este evento de exemplo convida os lutadores a concluir desafios de treino juntos. Forme uma equipe, experimente um novo combo e compare seu progresso. Datas, recompensas e detalhes de participação são fictícios.'
        },
        system: {
            en: 'This sample system notice demonstrates how maintenance and update information will appear. No maintenance, account change, or game update is scheduled by this demonstration.',
            pt: 'Este aviso de sistema demonstra como serão exibidas informações de manutenção e atualização. Nenhuma manutenção, alteração de conta ou atualização do jogo está agendada por esta demonstração.'
        }
    };
    window.demoNews = topics.map(function (topic, index) {
        return {
            id: 'demo-' + (index + 1),
            category: topic[0],
            date: new Date(Date.UTC(2026, 11, 1 - index)).toISOString().slice(0, 10),
            title: { en: topic[1], pt: topic[2] },
            body: descriptions[topic[0]]
        };
    });
}());