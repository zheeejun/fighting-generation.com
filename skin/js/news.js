(function () {
    'use strict';
    var list = document.getElementById('newsListUL');
    if (!list) return;
    var items = window.demoNews || [];
    var pagination = document.querySelector('.paginationDiv');
    var pageSize = pagination ? 11 : 5;
    var category = 'all';
    var page = 1;
    var openedItem;
    var lang = function () { return document.documentElement.lang === 'en' ? 'en' : 'pt'; };
    var copy = {
        en: {
            notice: 'Demo news — all announcements, dates, and events below are fictional.',
            prefix: '[Demo] ', previous: 'Previous page', next: 'Next page', close: 'Close',
            news: 'Press', events: 'Event', system: 'System'
        },
        pt: {
            notice: 'Notícias de demonstração — todos os anúncios, datas e eventos abaixo são fictícios.',
            prefix: '[Demonstração] ', previous: 'Página anterior', next: 'Próxima página', close: 'Fechar',
            news: 'Imprensa', events: 'Evento', system: 'Sistema'
        }
    };
    function element(tag, className, text) {
        var node = document.createElement(tag);
        if (className) node.className = className;
        if (text !== undefined) node.textContent = text;
        return node;
    }
    var notice = element('p', 'demo-news-notice');
    list.parentElement.insertBefore(notice, list);
    var modal = element('div', 'modal fade demo-news-modal');
    modal.id = 'demoNewsModal';
    modal.tabIndex = -1;
    modal.setAttribute('aria-labelledby', 'demoNewsTitle');
    modal.setAttribute('aria-hidden', 'true');
    var dialog = element('div', 'modal-dialog modal-dialog-centered modal-dialog-scrollable');
    var content = element('div', 'modal-content');
    var header = element('div', 'modal-header');
    var title = element('h2', 'modal-title fs-5');
    title.id = 'demoNewsTitle';
    var close = element('button', 'btn-close');
    close.type = 'button';
    close.dataset.bsDismiss = 'modal';
    header.append(title, close);
    var body = element('div', 'modal-body');
    var metadata = element('p', 'demo-news-meta');
    var detail = element('p');
    var disclaimer = element('p', 'demo-news-notice');
    body.append(metadata, detail, disclaimer);
    content.append(header, body);
    dialog.appendChild(content);
    modal.appendChild(dialog);
    document.body.appendChild(modal);
    modal.addEventListener('hidden.bs.modal', function () { openedItem = undefined; });
    function renderDetail(item) {
        var language = lang();
        var labels = copy[language];
        title.textContent = labels.prefix + item.title[language];
        metadata.textContent = labels[item.category] + ' · ' + item.date;
        detail.textContent = item.body[language];
        disclaimer.textContent = labels.notice;
        close.setAttribute('aria-label', labels.close);
    }
    function pageButton(label, destination, className, disabled, ariaLabel) {
        var button = element('button', 'paginationItem ' + className, label);
        button.type = 'button';
        button.disabled = disabled;
        button.setAttribute('aria-label', ariaLabel || label);
        if (destination === page && className.indexOf('paginationItemNum') !== -1) {
            button.classList.add('active');
            button.setAttribute('aria-current', 'page');
        }
        button.addEventListener('click', function () { page = destination; render(); });
        return button;
    }
    function render() {
        var language = lang();
        var labels = copy[language];
        var filtered = items.filter(function (item) { return category === 'all' || item.category === category; });
        var totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
        page = Math.max(1, Math.min(page, totalPages));
        notice.textContent = labels.notice;
        list.textContent = '';
        filtered.slice((page - 1) * pageSize, page * pageSize).forEach(function (item) {
            var row = element('li');
            var link = element('a');
            link.href = '#news-' + item.id;
            var newsTitle = element('span', 'newsTitle', labels.prefix + item.title[language]);
            var date = element('time', 'newsDate', item.date);
            date.dateTime = item.date;
            link.append(newsTitle, date);
            link.addEventListener('click', function (event) {
                event.preventDefault();
                openedItem = item;
                renderDetail(item);
                bootstrap.Modal.getOrCreateInstance(modal).show();
            });
            row.appendChild(link);
            list.appendChild(row);
        });
        if (pagination) {
            pagination.textContent = '';
            pagination.appendChild(pageButton('‹', page - 1, 'paginationPrev', page === 1, labels.previous));
            for (var number = 1; number <= totalPages; number++) {
                pagination.appendChild(pageButton(String(number), number, 'paginationItemNum', false));
            }
            pagination.appendChild(pageButton('›', page + 1, 'paginationNext', page === totalPages, labels.next));
        }
        if (openedItem) renderDetail(openedItem);
    }
    document.querySelectorAll('.newsListTagImg').forEach(function (tab) {
        tab.tabIndex = 0;
        tab.setAttribute('role', 'button');
        function select() {
            category = tab.dataset.name;
            page = 1;
            document.querySelectorAll('.newsListTagImg').forEach(function (other) {
                var selected = other === tab;
                other.classList.toggle('active', selected);
                other.setAttribute('aria-pressed', String(selected));
            });
            render();
        }
        tab.setAttribute('aria-pressed', String(tab.dataset.name === category));
        tab.addEventListener('click', select);
        tab.addEventListener('keydown', function (event) {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                select();
            }
        });
    });
    document.addEventListener('languagechange', function () { page = 1; render(); });
    render();
}());