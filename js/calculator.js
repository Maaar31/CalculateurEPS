/**
 * Logique de calcul
 */

const Calculator = {
    /**
     * Calcule le résultat final
     * @param {string} gender - 'F' ou 'G'
     * @param {object} data - { echauffement, preparation, time_2nages, time_crawl, coups_bras }
     * @returns {object} { score: number, appreciation: string, details: string }
     */
    calculate: function (gender, data) {
        // Sécuriser le genre
        const scale = (gender === 'F') ? BAREME.F : BAREME.G;

        let score = 0;
        let details = [];

        // 1. Échauffement (Logique simple) -> Ne compte plus pour la note sur 12
        let ptsEchauff = 0; // Ne compte pas
        if (data.echauffement >= 100) details.push(`Échauffement: Saisi (${data.echauffement}m)`);

        // 2. Préparation (m) -> Ne compte plus
        let ptsPrep = 0; // Ne compte pas
        if (data.preparation >= 100) details.push(`Préparation: Saisi (${data.preparation}m)`);

        // 3. Performance Temps (Moyenne 50m 2 Nages + 50m Crawl) -> Sur 6
        const avgTime = (data.time_2nages + data.time_crawl) / 2;
        const ptsTime = this.findScore(avgTime, scale.time_table);
        score += ptsTime;
        details.push(`Temps Moyen (${avgTime.toFixed(2)}s): ${ptsTime}/6 pts`);

        // 4. Performance Bras -> Sur 6
        const ptsStroke = this.findScore(data.coups_bras, scale.stroke_table);
        score += ptsStroke;
        details.push(`Coups de bras (${data.coups_bras}): ${ptsStroke}/6 pts`);

        // Score total max = 12
        score = Math.max(0, score);

        return {
            score: score.toFixed(2),
            totalMax: 12,
            appreciation: this.getAppreciation(score),
            details: details
        };
    },

    /**
     * Trouve le score correspondant dans une table de seuils.
     */
    findScore: function (value, table) {
        for (let i = 0; i < table.length; i++) {
            if (value <= table[i].threshold) {
                return table[i].score;
            }
        }
        return 0; // Fallback si au dessus de tout
    },

    getAppreciation: function (score) {
        // Adaptation pour note sur 12
        if (score >= 10) return "Excellent";
        if (score >= 9) return "Très Bon";
        if (score >= 7) return "Bon";
        if (score >= 5) return "Moyen";
        return "Faible";
    }
};

window.Calculator = Calculator;
