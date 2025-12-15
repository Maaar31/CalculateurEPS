/**
 * Main application logic
 * Connects the UI to the Calculator
 */

document.addEventListener('DOMContentLoaded', () => {
    // Éléments du DOM
    const form = document.getElementById('calcForm');
    const btnCalc = document.getElementById('btn-calc');
    const resultCard = document.getElementById('result');
    const scoreValue = document.getElementById('score-value');
    const appreciation = document.getElementById('appreciation');
    const detailsList = document.getElementById('details-list');
    const genderInputs = document.querySelectorAll('input[name="gender"]');

    // Fonction de calcul et d'affichage
    function performCalculation() {
        // 1. Récupérer le genre
        const gender = document.querySelector('input[name="gender"]:checked').value;

        // 2. Récupérer les données du formulaire
        const echauffement = parseFloat(document.getElementById('echauffement').value);
        const preparation = parseFloat(document.getElementById('preparation').value);
        const pdf_2nages = parseFloat(document.getElementById('pdf_2nages').value);
        const crawl = parseFloat(document.getElementById('crawl').value);
        const coups_bras = parseInt(document.getElementById('coups_bras').value);

        // Vérification basique si tout est rempli (pour affichage automatique)
        if (isNaN(echauffement) || isNaN(preparation) || isNaN(pdf_2nages) || isNaN(crawl) || isNaN(coups_bras)) {
            // Si c'était un clic manuel, on pourrait alerter, mais sinon on attend
            return;
        }

        // 3. Appeler le calculateur
        const data = {
            echauffement,
            preparation,
            time_2nages: pdf_2nages,
            time_crawl: crawl,
            coups_bras
        };

        const result = window.Calculator.calculate(gender, data);

        // 4. Afficher le résultat
        scoreValue.textContent = result.score;
        document.querySelector('.max-score').textContent = '/' + result.totalMax;
        appreciation.textContent = result.appreciation;

        // Couleur dynamique selon le score (sur 12)
        if (result.score >= 10) scoreValue.style.color = '#10b981'; // Green
        else if (result.score >= 6) scoreValue.style.color = '#f59e0b'; // Amber
        else scoreValue.style.color = '#ef4444'; // Red

        // Logs détaillés
        detailsList.innerHTML = '';
        result.details.forEach(log => {
            const li = document.createElement('li');
            li.textContent = log;
            detailsList.appendChild(li);
        });

        resultCard.classList.remove('hidden');
    }

    // Écouteurs d'événements

    // Bouton Calculer
    btnCalc.addEventListener('click', () => {
        // Force validation HTML5
        if (form.reportValidity()) {
            performCalculation();
        }
    });

    // Calcul automatique au changement des inputs (optionnel, moderne UX)
    form.addEventListener('input', () => {
        // On ne calcule que si tout est valide pour éviter de flasher des 0
        if (form.checkValidity()) {
            performCalculation();
        }
    });

    // Changement de genre -> recalculer
    genderInputs.forEach(input => {
        input.addEventListener('change', performCalculation);
    });
});
