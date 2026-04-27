document.addEventListener('DOMContentLoaded', () => {
    // Selection Helpers
    const el = (id) => document.getElementById(id);
    const inputs = ['cash', 'burn', 'slider', 'currency'].map(id => el(id));

    // Theme Switcher Logic
    el('theme-toggle').onclick = (e) => {
        const btn = e.target.closest('.t-btn');
        if (!btn) return;
        
        const mode = btn.dataset.mode;
        document.body.classList.toggle('light-mode', mode === 'light');
        
        // Visual indicator movement
        const indicator = document.querySelector('.indicator');
        indicator.style.transform = mode === 'light' ? 'translateX(48px)' : 'translateX(0px)';
        
        document.querySelectorAll('.t-btn').forEach(b => b.classList.toggle('active', b === btn));
        calculate();
    };

    function calculate() {
        const [cash, burn, slider, locale] = [
            parseFloat(inputs[0].value) || 0,
            parseFloat(inputs[1].value) || 0,
            parseInt(inputs[2].value),
            inputs[3].value
        ];

        el('opt-val').innerText = `${slider}%`;
        
        // Calculate Net Burn and Runway
        const optimizedBurn = burn * (1 - (slider / 100));
        const runway = optimizedBurn <= 0 ? 24 : Math.min(cash / optimizedBurn, 24);
        
        // Forecast Date
        const zeroDate = new Date();
        zeroDate.setMonth(zeroDate.getMonth() + Math.floor(runway));
        
        updateUI(runway, zeroDate, locale);
    }

    function updateUI(runway, date, locale) {
        const body = document.body;
        const badge = el('status-badge');
        const statusText = el('status-text');

        // 1. Reset and Set Stress Levels
        body.classList.remove('level-relaxed', 'level-mid', 'level-panic');

        if (runway < 6) {
            body.classList.add('level-panic');
            badge.innerText = "CRITICAL PROTOCOL";
            statusText.innerText = "EMERGENCY: CAPITAL DEPLETION";
        } else if (runway >= 6 && runway <= 12) {
            body.classList.add('level-mid');
            badge.innerText = "CAUTION REQUIRED";
            statusText.innerText = "WARNING: MONITOR BURN";
        } else {
            body.classList.add('level-relaxed');
            badge.innerText = "SECURE RUNWAY";
            statusText.innerText = "SYSTEM OPERATIONAL";
        }

        // 2. Update Numerical Displays
        el('months').innerText = runway >= 24 ? "24+" : runway.toFixed(1);
        el('days').innerText = Math.floor(runway * 30.41).toLocaleString();
        el('date').innerText = date.toLocaleDateString(locale, { 
            year: 'numeric', 
            month: 'short' 
        }).toUpperCase();

        // 3. Gauge Progress (Circumference is 264)
        const progressFactor = runway / 24;
        const offset = 264 - (progressFactor * 264);
        el('fill').style.strokeDashoffset = offset;

        // 4. Strategic Advice Logic
        const advice = el('advice');
        if (runway < 6) {
            advice.innerText = "🚨 Immediate Action: Secure bridge funding or slash non-critical OPEX by 25% today.";
        } else if (runway < 12) {
            advice.innerText = "⚠️ Fundraising Window: You are in the 'Yellow Zone'. Initiate investor outreach immediately.";
        } else {
            advice.innerText = "✅ Default Alive: Capital efficiency is stable. Focus on scaling unit economics.";
        }
    }

    // Attach Listeners
    inputs.forEach(input => {
        input.addEventListener('input', calculate);
    });

    // Initial Execution
    calculate();
});