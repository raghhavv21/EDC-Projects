**RUNWAY.OPS PROJECT OVERVIEW AND FEATURES**

**1. PROJECT SUMMARY**
Runway.ops is a high-end financial forecasting dashboard designed for startup founders. The application provides a visual and mathematical representation of a company's financial survival window, known as 'runway'. It is built using semantic HTML5, CSS3, and vanilla JavaScript.

**2. CORE CALCULATIONS AND LOGIC**
The application performs real-time financial modeling based on three primary variables:
- **Cash on Hand:** The total liquid capital available to the company.
- **Monthly Gross Burn:** The total monthly operating expenses.
- **Burn Optimization:** A user-controlled percentage reduction in monthly expenses.

The core formula determines the months of survival by dividing the Cash on Hand by the Net Burn (Gross Burn minus optimizations).

**3. REGIONAL AND CURRENCY SUPPORT**
The system is built to be currency-agnostic, supporting multiple financial locales:
- **INR (Indian Rupee):** Default setting with lakh/crore formatting.
- **USD (US Dollar):** Standard million/billion formatting.
- **EUR (Euro):** European formatting standards.
- **GBP (British Pound):** UK formatting standards.

**4. VISUAL MONITORING (THE GAUGE)**
A 24-month circular gauge provides the primary status indicator. The gauge maps the calculated runway to a visual arc. It is capped at 24 months to maintain focus on the immediate operational window.

**5. STRATEGIC STATE SYSTEM**
The application transitions between three operational states based on the months of runway remaining:

* **State A: Relaxed (> 12 Months)**
    * System Status: Operational.
    * Visuals: Green accents and steady indicators.
    * Strategic Advice: Focus on scaling and hiring.

* **State B: Warning (6 - 12 Months)**
    * System Status: Caution.
    * Visuals: Amber accents and highlighted projection cards.
    * Strategic Advice: Initiate fundraising outreach immediately.

* **State C: Critical (< 6 Months)**
    * System Status: Emergency.
    * Visuals: Red ambient glow, pulsing badges, and flickering urgency displays.
    * Strategic Advice: Immediate burn reduction and bridge capital requirements.

**6. USER INTERFACE FEATURES**
- **Bento Grid Layout:** Modular design for high information density and legibility.
- **Optimization Slider:** A "what-if" tool allowing founders to simulate expense reductions.
- **Dynamic Projections:** Real-time calculation of "Days Until Zero" and the specific calendar month of capital depletion.
- **Dual Theme System:** Optimized dark and light modes for different environment luminances.

**7. DESIGN SPECIFICATIONS**
- **Typography:** Space Grotesk for headlines, Inter for UI text, and JetBrains Mono for financial data.
- **Textures:** Grainy gradient overlays to provide visual depth.
- **Performance:** GPU-accelerated animations for smooth transitions without calculation lag.
