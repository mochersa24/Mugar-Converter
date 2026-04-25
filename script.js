document.addEventListener('DOMContentLoaded', function() {
    const startBtn = document.getElementById('start-btn'); 
    const splashScreen = document.getElementById('splash-screen');
    const mainContent = document.getElementById('main-content');

    if (mainContent) {
        mainContent.style.display = 'none';
        mainContent.style.opacity = '0';
    }

    if (startBtn && splashScreen && mainContent) {
        startBtn.addEventListener('click', function(e) {
            e.preventDefault(); 
            splashScreen.style.transition = 'opacity 0.4s ease';
            splashScreen.style.opacity = '0';
            
            setTimeout(() => {
                splashScreen.style.display = 'none';
                mainContent.style.display = 'block';
                setTimeout(() => {
                    mainContent.style.transition = 'opacity 0.5s ease-out';
                    mainContent.style.opacity = '1';
                }, 50);
            }, 400);
        });
    }

    const tabButtons = document.querySelectorAll('.tab-button');
    const converterSection1 = document.querySelector('.converter-box');
    const converterSection2 = document.querySelector('.results-section');
    const perbandinganSection = document.querySelector('.perbandingan-section');
    const trenSection = document.querySelector('.tren-section');

    function hideAllSections() {
        if(converterSection1) converterSection1.style.display = 'none';
        if(converterSection2) converterSection2.style.display = 'none';
        if(perbandinganSection) perbandinganSection.style.display = 'none';
        if(trenSection) trenSection.style.display = 'none';
    }

    hideAllSections();
    if(converterSection1) converterSection1.style.display = 'block';
    if(converterSection2) converterSection2.style.display = 'block';
    
    tabButtons.forEach(btn => btn.classList.remove('active'));
    if(tabButtons[0]) tabButtons[0].classList.add('active');

    tabButtons.forEach((button, index) => {
        button.addEventListener('click', () => {
            tabButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            hideAllSections();

            if (index === 0) {
                if(converterSection1) converterSection1.style.display = 'block';
                if(converterSection2) converterSection2.style.display = 'block';
            } else if (index === 1) {
                if(perbandinganSection) perbandinganSection.style.display = 'flex';
            } else if (index === 2) {
                if(trenSection) trenSection.style.display = 'flex';
            }
        });
    });

    const selectTrigger = document.querySelector('.select-trigger');
    const selectOptions = document.querySelector('.select-options');
    const options = document.querySelectorAll('.option');

    if (selectTrigger && selectOptions) {
        selectTrigger.addEventListener('click', function(e) {
            e.stopPropagation();
            const isOpen = selectOptions.style.display === 'block';
            selectOptions.style.display = isOpen ? 'none' : 'block';
            if (!isOpen) {
                selectTrigger.classList.add('active-border');
            } else {
                selectTrigger.classList.remove('active-border');
            }
        });

        options.forEach(option => {
            option.addEventListener('click', function(e) {
                e.stopPropagation();
                const selectedCurrencyHtml = this.querySelector('.currency-display').innerHTML;
                selectTrigger.querySelector('.currency-display').innerHTML = selectedCurrencyHtml;
                options.forEach(opt => {
                    opt.classList.remove('selected');
                    const checkIcon = opt.querySelector('.check-icon');
                    if (checkIcon) checkIcon.remove();
                });
                this.classList.add('selected');
                const checkSpan = document.createElement('span');
                checkSpan.className = 'check-icon';
                checkSpan.textContent = '✓';
                this.appendChild(checkSpan);
                selectOptions.style.display = 'none';
                selectTrigger.classList.remove('active-border');
                updateCalculations();
            });
        });

        document.addEventListener('click', function() {
            selectOptions.style.display = 'none';
            selectTrigger.classList.remove('active-border');
        });
    }

    const resultCards = document.querySelectorAll('.result-card');
    resultCards.forEach(card => {
        const footerToggle = card.querySelector('.card-footer');
        if (footerToggle) {
            footerToggle.addEventListener('click', () => {
                card.classList.toggle('expanded');
            });
        }
    });

    const tooltip = document.getElementById('chart-tooltip');
        
    const points = document.querySelectorAll('.chart-point');
    points.forEach(point => {
        point.addEventListener('mouseenter', (e) => {
            const month = e.target.getAttribute('data-month');
            const price = e.target.getAttribute('data-price');
            tooltip.innerHTML = `<div class="tooltip-title">${month}</div><div class="tooltip-value">price : ${price}</div>`;
            tooltip.style.opacity = '1';
        });
        point.addEventListener('mousemove', (e) => {
            tooltip.style.left = (e.pageX + 15) + 'px';
            tooltip.style.top = (e.pageY - 15) + 'px';
        });
        point.addEventListener('mouseleave', () => {
            tooltip.style.opacity = '0';
        });
    });

    const bars = document.querySelectorAll('.bar');
    bars.forEach(bar => {
        bar.addEventListener('mouseenter', (e) => {
            const month = e.target.getAttribute('data-month');
            const volume = e.target.getAttribute('data-volume');
            tooltip.innerHTML = `<div class="tooltip-title">${month}</div><div class="tooltip-value">volume : ${volume}</div>`;
            tooltip.style.opacity = '1';
            e.target.style.opacity = '0.7'; 
        });
        bar.addEventListener('mousemove', (e) => {
            tooltip.style.left = (e.pageX + 15) + 'px';
            tooltip.style.top = (e.pageY - 15) + 'px';
        });
        bar.addEventListener('mouseleave', (e) => {
            tooltip.style.opacity = '0';
            e.target.style.opacity = '1';
        });
    });

    const pieSlices = document.querySelectorAll('.pie-slice');
    pieSlices.forEach(slice => {
        slice.addEventListener('mouseenter', (e) => {
            const label = e.target.getAttribute('data-label');
            const value = e.target.getAttribute('data-value');
            tooltip.innerHTML = `<div style="font-weight:600; color:#0f172a; padding: 2px 4px;">${label} : ${value}</div>`;
            tooltip.style.opacity = '1';
            e.target.style.opacity = '0.85'; 
        });
        slice.addEventListener('mousemove', (e) => {
            tooltip.style.left = (e.pageX + 15) + 'px';
            tooltip.style.top = (e.pageY - 15) + 'px';
        });
        slice.addEventListener('mouseleave', (e) => {
            tooltip.style.opacity = '0';
            e.target.style.opacity = '1';
        });
    });

    const themeCheckbox = document.getElementById('themeCheckbox');
    const sunIcon = document.querySelector('.mode img[alt="Ikon Matahari"]');
    const moonIcon = document.querySelector('.mode img[alt="Ikon Bulan"]');
    
    if (themeCheckbox) {
        themeCheckbox.addEventListener('change', function() {
            if (this.checked) {
                document.body.classList.add('dark-mode');
                if (sunIcon) sunIcon.src = 'matahari-nm.png';
                if (moonIcon) moonIcon.src = 'bulan-nm.png';
            } else {
                document.body.classList.remove('dark-mode');
                if (sunIcon) sunIcon.src = 'Matahari.png';
                if (moonIcon) moonIcon.src = 'Bulan.png';
            }
        });
    }

    const inputField = document.querySelector('.custom-input');
    
    function updateCalculations() {
        if (!inputField) return;
        
        let rawValue = inputField.value.replace(/[^0-9.-]+/g,"");
        let amount = parseFloat(rawValue) || 0;
        
        const activeCurrencyEl = document.querySelector('.select-trigger .currency-code');
        const currencyCode = activeCurrencyEl ? activeCurrencyEl.textContent : 'USD';
        
        const RATES = {
            'USD': { rate: 1, locale: 'en-US' },
            'IDR': { rate: 15600, locale: 'id-ID' },
            'EUR': { rate: 0.92, locale: 'de-DE' }
        };
        const curr = RATES[currencyCode] || RATES['USD'];
        
        const GOLD_PRICE_USD_OZ = 4705; 
        const GRAMS_PER_OZ = 31.1035;   
        
        let amountInUSD = amount / curr.rate; 
        let totalOz = amountInUSD / GOLD_PRICE_USD_OZ;
        let totalGram = totalOz * GRAMS_PER_OZ;
        
        let pricePerGramUSD = GOLD_PRICE_USD_OZ / GRAMS_PER_OZ;
        let pricePerGramCurr = pricePerGramUSD * curr.rate;
        
        const formatCurr = (val) => new Intl.NumberFormat(curr.locale, { style: 'currency', currency: currencyCode }).format(val);
        const formatNum = (val, decimals=4) => new Intl.NumberFormat('id-ID', { minimumFractionDigits: decimals, maximumFractionDigits: decimals }).format(val);
        const formatUSD = (val) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(val);

        const topCardsValue = document.querySelectorAll('.kolom-value');
        if (topCardsValue.length > 0) {
            topCardsValue[0].textContent = formatCurr(GOLD_PRICE_USD_OZ * curr.rate);
        }

        const summaryValues = document.querySelectorAll('.summary-value');
        if (summaryValues.length >= 3) {
            summaryValues[0].textContent = formatCurr(4850 * curr.rate);
            summaryValues[1].textContent = formatCurr(4100 * curr.rate);
            summaryValues[2].textContent = formatCurr(4450 * curr.rate);
        }

        const percentages = [1, 0.75, 0.5, 0.25, 0.1];
        const cards = document.querySelectorAll('.result-card');
        
        cards.forEach((card, index) => {
            if (index >= percentages.length) return;
            let p = percentages[index];
            
            let cardAmount = amount * p;
            let cardOz = totalOz * p;
            let cardGram = totalGram * p;
            
            const valMain = card.querySelector('.col-value-main');
            const valSub = card.querySelector('.col-input .col-sub');
            if (valMain) valMain.textContent = formatCurr(cardAmount);
            if (valSub) valSub.textContent = `≈ ${formatCurr(cardAmount)}`;
            
            const ozEl = card.querySelector('.col-oz .col-value-orange');
            if (ozEl) ozEl.textContent = `${formatNum(cardOz, 4)} oz`;
            
            const gramEl = card.querySelector('.col-gram .col-value-orange');
            if (gramEl) gramEl.textContent = `${formatNum(cardGram, 2)} g`;
            
            const detailTexts = card.querySelectorAll('.detail-value-text');
            if(detailTexts.length >= 2) {
                detailTexts[0].textContent = formatCurr(pricePerGramCurr);
                detailTexts[1].textContent = `1 USD = ${formatNum(curr.rate, 4)} ${currencyCode}`;
            }
        });

        const tableRows = document.querySelectorAll('.tabel-perbandingan tbody tr');
        tableRows.forEach((row, index) => {
            if (index >= percentages.length) return;
            let p = percentages[index];
            
            let rowAmount = amount * p;
            let rowUSD = amountInUSD * p;
            let rowOz = totalOz * p;
            let rowGram = totalGram * p;
            
            const cells = row.querySelectorAll('td');
            if (cells.length >= 5) {
                cells[1].textContent = formatCurr(rowAmount);
                cells[2].textContent = formatUSD(rowUSD);
                cells[3].textContent = formatNum(rowOz, 4);
                cells[4].textContent = formatNum(rowGram, 2);
            }
        });

        const distBars = document.querySelectorAll('.dist-bar-item');
        distBars.forEach((bar, index) => {
             if (index >= percentages.length) return;
             let p = percentages[index];
             let barGram = totalGram * p;
             const valWrap = bar.querySelector('.dist-value-wrap');
             if (valWrap) valWrap.textContent = `${formatNum(barGram, 2)} g`;
        });
    }

    if (inputField) {
        inputField.addEventListener('input', updateCalculations);
    }
    
    updateCalculations();
});