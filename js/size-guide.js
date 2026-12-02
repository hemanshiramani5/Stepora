(() => {
    const modal = document.getElementById('sizeGuideModal');
    const openButton = document.getElementById('openSizeGuide');
    const closeButton = document.getElementById('closeSizeGuide');
    const tabs = Array.from(document.querySelectorAll('.size-range-tab'));
    const tableBody = document.getElementById('sizeGuideTableBody');
    const measureToggle = document.getElementById('measureToggle');
    const measureContent = document.getElementById('measureContent');
    const measurePlus = document.getElementById('measurePlus');
    if (!modal || !openButton || !closeButton || !tableBody) return;

    // Measurements follow the reference chart for UK sizes 1-3; remaining ranges
    // continue the same size progression as a practical guide.
    const ranges = [
        [
            ['UK', '1', '2', '3'],
            ['EUR', '34', '35', '36'],
            ['Foot length cm', '21.6', '22.3', '23'],
            ['Joint girth cm', '21', '21.5', '22'],
            ['Calf girth, widest point cm', '35', '35.5', '36']
        ],
        [
            ['UK', '4', '5', '6'],
            ['EUR', '37', '38', '39'],
            ['Foot length cm', '23.7', '24.3', '25'],
            ['Joint girth cm', '22.5', '23', '23.5'],
            ['Calf girth, widest point cm', '36.5', '37', '37.5']
        ],
        [
            ['UK', '7', '8', '9'],
            ['EUR', '40', '41', '42'],
            ['Foot length cm', '25.6', '26.3', '27'],
            ['Joint girth cm', '24', '24.5', '25'],
            ['Calf girth, widest point cm', '38', '38.5', '39']
        ]
    ];

    function renderRange(index) {
        tableBody.innerHTML = ranges[index].map((row, rowIndex) => {
            const Tag = rowIndex === 0 ? 'th' : 'td';
            return `<tr>${row.map((cell, cellIndex) => `<${Tag}${cellIndex === 0 ? ' scope="row"' : ''}>${cell}</${Tag}>`).join('')}</tr>`;
        }).join('');
        tabs.forEach((tab, i) => {
            const active = i === index;
            tab.classList.toggle('active', active);
            tab.setAttribute('aria-selected', String(active));
        });
    }

    function openGuide() {
        modal.classList.add('open');
        modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
        closeButton.focus();
    }
    function closeGuide() {
        modal.classList.remove('open');
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
        openButton.focus();
    }

    openButton.addEventListener('click', openGuide);
    closeButton.addEventListener('click', closeGuide);
    modal.addEventListener('click', event => { if (event.target === modal) closeGuide(); });
    document.addEventListener('keydown', event => { if (event.key === 'Escape' && modal.classList.contains('open')) closeGuide(); });
    tabs.forEach(tab => tab.addEventListener('click', () => renderRange(Number(tab.dataset.range))));
    if (measureToggle && measureContent) {
        measureToggle.addEventListener('click', () => {
            const expanded = measureToggle.getAttribute('aria-expanded') === 'true';
            measureToggle.setAttribute('aria-expanded', String(!expanded));
            measureContent.hidden = expanded;
            if (measurePlus) measurePlus.textContent = expanded ? '+' : '−';
        });
    }
    renderRange(0);
})();
