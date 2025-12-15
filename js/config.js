/**
 * Configuration du barème (Scale Configuration)
 * 
 * Ce fichier contient les données utilisées pour le calcul.
 */

const BAREME = {
    // Coefficients ou points max par catégorie
    maxPoints: 20, // Total possible si on garde Echauffement/Prep

    // Barème Filles
    F: {
        echauffement: { max: 2, label: "Échauffement (pts)" },
        preparation: { max: 2, label: "Préparation (pts)" },

        // Table de correspondance Temps Moyen (50m Crawl + 50m 2 Nages) / 2
        // Les seuils sont en secondes. "threshold": temps MAX pour avoir "score".
        // On triera par ordre croissant de performance (du pire au meilleur temps).
        time_table: [
            { threshold: 44.5, score: 6 },   // 44,5s et moins -> 6
            { threshold: 45, score: 5.75 },
            { threshold: 45.5, score: 5.5 },
            { threshold: 46.5, score: 5.25 },
            { threshold: 47.5, score: 5 },
            { threshold: 48.5, score: 4.75 },
            { threshold: 49.5, score: 4.5 },
            { threshold: 50.5, score: 4.25 },
            { threshold: 51.5, score: 4 },
            { threshold: 52.5, score: 3.75 },
            { threshold: 53.5, score: 3.5 },
            { threshold: 54.5, score: 3.25 },
            { threshold: 55.5, score: 3 },
            { threshold: 56.5, score: 2.75 },
            { threshold: 57.5, score: 2.5 },
            { threshold: 58.5, score: 2.25 },
            { threshold: 59.5, score: 2 },
            { threshold: 61, score: 1.75 },     // 1min01s
            { threshold: 63, score: 1.5 },      // 1min03s
            { threshold: 65, score: 1.25 },     // 1min05s
            { threshold: 67, score: 1 },        // 1min07s
            { threshold: 69, score: 0.75 },     // 1min09s
            { threshold: 71, score: 0.5 },      // 1min11s
            { threshold: 74, score: 0.25 },     // 1min14s
            { threshold: Infinity, score: 0 }   // Plus de 1min16 (76s) -> 0. Note: le prompt dit > 1min16 -> 0.
        ],

        // Table coups de bras
        // "threshold": nb coups MAX pour avoir "score"
        stroke_table: [
            { threshold: 35, score: 6 },    // 35 et moins -> 6
            { threshold: 36, score: 5.75 },
            { threshold: 37, score: 5.5 },
            { threshold: 38, score: 5.25 },
            { threshold: 39, score: 5 },
            { threshold: 40, score: 4.75 },
            { threshold: 41, score: 4.5 },
            { threshold: 42, score: 4.25 },
            { threshold: 43, score: 4 },
            { threshold: 44, score: 3.75 },
            { threshold: 45, score: 3.5 },
            { threshold: 46, score: 3.25 },
            { threshold: 47, score: 3 },
            { threshold: 48, score: 2.75 },
            { threshold: 49, score: 2.5 },
            { threshold: 50, score: 2.25 },
            { threshold: 51, score: 2 },
            { threshold: 52, score: 1.75 },
            { threshold: 53, score: 1.5 },
            { threshold: 54, score: 1.25 },
            { threshold: 55, score: 1 },
            { threshold: 56, score: 0.75 },
            { threshold: 57, score: 0.5 },
            { threshold: 58, score: 0.25 },
            { threshold: Infinity, score: 0 } // Plus de 59 -> 0
        ]
    },

    // Barème Garçons
    G: {
        echauffement: { max: 2, label: "Échauffement (pts)" },
        preparation: { max: 2, label: "Préparation (pts)" },

        time_table: [
            { threshold: 37.5, score: 6 },
            { threshold: 37.8, score: 5.75 },
            { threshold: 38, score: 5.5 },
            { threshold: 38.5, score: 5.25 },
            { threshold: 39, score: 5 },
            { threshold: 39.5, score: 4.75 },
            { threshold: 40, score: 4.5 },
            { threshold: 40.5, score: 4.25 },
            { threshold: 41, score: 4 },
            { threshold: 41.5, score: 3.75 },
            { threshold: 42, score: 3.5 },
            { threshold: 42.5, score: 3.25 },
            { threshold: 43, score: 3 },
            { threshold: 44, score: 2.75 },
            { threshold: 45, score: 2.5 },
            { threshold: 46, score: 2.25 },
            { threshold: 47, score: 2 },
            { threshold: 48, score: 1.75 },
            { threshold: 49, score: 1.5 },
            { threshold: 50, score: 1.25 },
            { threshold: 52, score: 1 },
            { threshold: 54, score: 0.75 },
            { threshold: 56, score: 0.5 },
            { threshold: 58, score: 0.25 },
            { threshold: Infinity, score: 0 } // Plus de 60 -> 0
        ],

        stroke_table: [
            { threshold: 33, score: 6 },
            { threshold: 34, score: 5.75 },
            { threshold: 35, score: 5.5 },
            { threshold: 36, score: 5.25 },
            { threshold: 37, score: 5 },
            { threshold: 38, score: 4.75 },
            { threshold: 39, score: 4.5 },
            { threshold: 40, score: 4.25 },
            { threshold: 41, score: 4 },
            { threshold: 42, score: 3.75 },
            { threshold: 43, score: 3.5 },
            { threshold: 44, score: 3.25 },
            { threshold: 45, score: 3 },
            { threshold: 46, score: 2.75 },
            { threshold: 47, score: 2.5 },
            { threshold: 48, score: 2.25 },
            { threshold: 49, score: 2 },
            { threshold: 50, score: 1.75 },
            { threshold: 51, score: 1.5 },
            { threshold: 52, score: 1.25 },
            { threshold: 53, score: 1 },
            { threshold: 54, score: 0.75 },
            { threshold: 55, score: 0.5 },
            { threshold: 56, score: 0.25 },
            { threshold: Infinity, score: 0 } // Plus de 57 -> 0
        ]
    }
};

window.BAREME = BAREME;
