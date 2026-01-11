// Переключение основных страниц
const navButtons = document.querySelectorAll('.nav-btn');
const pages = document.querySelectorAll('.page');

navButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        const target = btn.dataset.target;

        pages.forEach(p => p.classList.remove('active'));
        document.getElementById(target).classList.add('active');

        navButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
    });
});

// Клик по большой картинке -> страница "О сайте"
const hero = document.getElementById('hero-about');
hero.addEventListener('click', () => {
    pages.forEach(p => p.classList.remove('active'));
    document.getElementById('about').classList.add('active');

    navButtons.forEach(b => b.classList.remove('active'));
});

// Словарь: переключение подразделов
const sideDictButtons = document.querySelectorAll('.dictionary-page .side-btn');
const dictBlocks = document.querySelectorAll('.dict-block');

function activateDictBlock(id) {
    dictBlocks.forEach(block => {
        block.classList.remove('active');
    });
    const current = document.getElementById(id);
    if (current) current.classList.add('active');
}

sideDictButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        const dict = btn.dataset.dict;
        sideDictButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        if (dict === 'business') activateDictBlock('dict-business');
        if (dict === 'phrasebook') activateDictBlock('dict-phrasebook');
        if (dict === 'frequent') activateDictBlock('dict-frequent');
    });
});

// По умолчанию включаем Бизнес-словарь
activateDictBlock('dict-business');
document.querySelector('.dictionary-page .side-btn[data-dict="business"]').classList.add('active');


// Грамматика: переключение подразделов
const sideGramButtons = document.querySelectorAll('.grammar-page .side-btn');
const gramBlocks = document.querySelectorAll('.grammar-block');

function activateGramBlock(id) {
    gramBlocks.forEach(block => block.classList.remove('active'));
    const current = document.getElementById(id);
    if (current) current.classList.add('active');
}

sideGramButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        const gram = btn.dataset.gram;
        sideGramButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        if (gram === 'present') activateGramBlock('gram-present');
        if (gram === 'past') activateGramBlock('gram-past');
    });
});

// По умолчанию включаем Present Simple
activateGramBlock('gram-present');
document.querySelector('.grammar-page .side-btn[data-gram="present"]').classList.add('active');


// Поиск по спискам слов
const searchInputs = document.querySelectorAll('.search-input');

searchInputs.forEach(input => {
    input.addEventListener('input', () => {
        const listId = input.dataset.list;
        const value = input.value.toLowerCase().trim();
        const container = document.getElementById(listId);
        if (!container) return;

        const items = container.querySelectorAll('li');
        items.forEach(li => {
            const text = li.textContent.toLowerCase();
            li.style.display = text.includes(value) ? '' : 'none';
        });
    });
});
