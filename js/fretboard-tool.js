// Fretboard : visualisation superposable des gammes, pentatoniques et triades.
(() => {
    if (new URLSearchParams(window.location.search).get("view") !== "fretboard") return;

    const NOTE_NAMES = ["C", "C♯", "D", "D♯", "E", "F", "F♯", "G", "G♯", "A", "A♯", "B"];
    const NOTE_LETTERS = ["C", "D", "E", "F", "G", "A", "B"];
    const NATURAL_PITCHES = [0, 2, 4, 5, 7, 9, 11];
    const TUNING = [64, 59, 55, 50, 45, 40]; // corde 1 → corde 6
    const FRET_COUNT = 24;
    const PALETTE = ["#56b4e9", "#79d997", "#f0c419", "#e879a0", "#b692ff", "#fb923c", "#8b5a3c"];
    const FORMULAS = {
        ionian: { label: "Ionien", intervals: [0, 2, 4, 5, 7, 9, 11] },
        dorian: { label: "Dorien", intervals: [0, 2, 3, 5, 7, 9, 10] },
        phrygian: { label: "Phrygien", intervals: [0, 1, 3, 5, 7, 8, 10] },
        lydian: { label: "Lydien", intervals: [0, 2, 4, 6, 7, 9, 11] },
        mixolydian: { label: "Mixolydien", intervals: [0, 2, 4, 5, 7, 9, 10] },
        aeolian: { label: "Éolien", intervals: [0, 2, 3, 5, 7, 8, 10] },
        locrian: { label: "Locrien", intervals: [0, 1, 3, 5, 6, 8, 10] },
        harmonicMinor: { label: "Mineure harmonique", intervals: [0, 2, 3, 5, 7, 8, 11] },
        locrianNatural6: { label: "Locrien ♮6", intervals: [0, 1, 3, 5, 6, 9, 10] },
        ionianSharp5: { label: "Ionien ♯5", intervals: [0, 2, 4, 5, 8, 9, 11] },
        dorianSharp4: { label: "Dorien ♯4", intervals: [0, 2, 3, 6, 7, 9, 10] },
        phrygianDominant: { label: "Phrygien dominant", intervals: [0, 1, 4, 5, 7, 8, 10] },
        lydianSharp2: { label: "Lydien ♯2", intervals: [0, 3, 4, 6, 7, 9, 11] },
        ultraLocrian: { label: "Ultra locrien", intervals: [0, 1, 3, 4, 6, 8, 10] },
        melodicMinor: { label: "Mineure mélodique", intervals: [0, 2, 3, 5, 7, 9, 11] },
        dorianFlat2: { label: "Dorien ♭2", intervals: [0, 1, 3, 5, 7, 9, 10] },
        lydianAugmented: { label: "Lydien augmenté", intervals: [0, 2, 4, 6, 8, 9, 11] },
        lydianDominant: { label: "Lydien dominant", intervals: [0, 2, 4, 6, 7, 9, 10] },
        mixolydianFlat6: { label: "Mixolydien ♭6", intervals: [0, 2, 4, 5, 7, 8, 10] },
        locrianNatural2: { label: "Locrien ♮2", intervals: [0, 2, 3, 5, 6, 8, 10] },
        altered: { label: "Altérée", intervals: [0, 1, 3, 4, 6, 8, 10] },
        harmonicMajor: { label: "Majeure harmonique · Ionien ♭6", intervals: [0, 2, 4, 5, 7, 8, 11] },
        dorianFlat5: { label: "Dorien ♭5", intervals: [0, 2, 3, 5, 6, 9, 10] },
        phrygianFlat4: { label: "Phrygien ♭4", intervals: [0, 1, 3, 4, 7, 8, 10] },
        lydianFlat3: { label: "Lydien ♭3", intervals: [0, 2, 3, 6, 7, 9, 11] },
        mixolydianFlat2: { label: "Mixolydien ♭2", intervals: [0, 1, 4, 5, 7, 9, 10] },
        lydianAugmentedSharp2: { label: "Lydien augmenté ♯2", intervals: [0, 3, 4, 6, 8, 9, 10] },
        locrianDoubleFlat7: { label: "Locrien ♭♭7", intervals: [0, 1, 3, 5, 6, 8, 9] },
        hungarianMinor: { label: "Lydien ♯2 · ♯6", intervals: [0, 3, 4, 6, 7, 10, 11] },
        hungarianMinorMode2: { label: "Ultraphrygien", intervals: [0, 1, 3, 4, 7, 8, 9] },
        hungarianMinorMode3: { label: "Mineure hongroise", intervals: [0, 2, 3, 6, 7, 8, 11] },
        hungarianMinorMode4: { label: "Oriental", intervals: [0, 1, 4, 5, 6, 9, 10] },
        hungarianMinorMode5: { label: "Ionien augmenté ♯2", intervals: [0, 3, 4, 5, 8, 9, 11] },
        hungarianMinorMode6: { label: "Locrien ♭♭3 · ♭♭7", intervals: [0, 1, 2, 5, 6, 8, 9] },
        hungarianMinorMode7: { label: "Byzantin · Double harmonique majeur", intervals: [0, 1, 3, 5, 7, 8, 11] },
        minorPentatonic: { label: "Mineure", intervals: [0, 3, 5, 7, 10] },
        majorPentatonic: { label: "Majeure", intervals: [0, 2, 4, 7, 9] },
        dorianPentatonic: { label: "Dorien", intervals: [0, 2, 3, 7, 10] },
        phrygianPentatonic: { label: "Phrygien", intervals: [0, 1, 5, 7, 10] },
        lydianPentatonic: { label: "Lydien", intervals: [0, 2, 4, 6, 9] },
        mixolydianPentatonic: { label: "Mixolydien", intervals: [0, 2, 5, 7, 10] },
        locrianPentatonic: { label: "Locrien", intervals: [0, 1, 3, 6, 10] },
        harmonicMinorPentatonic: { label: "Mineure harmonique", intervals: [0, 3, 5, 7, 11] },
        phrygianDominantPentatonic: { label: "Phrygien dominant", intervals: [0, 1, 4, 7, 10] },
        lydianSharp2Pentatonic: { label: "Lydien ♯2", intervals: [0, 3, 4, 6, 11] },
        dorianSharp4Pentatonic: { label: "Dorien ♯4", intervals: [0, 2, 3, 6, 10] },
        locrianNatural6Pentatonic: { label: "Locrien ♮6", intervals: [0, 1, 3, 6, 9] },
        alteredDoubleFlat7Pentatonic: { label: "Altérée ♭♭7", intervals: [0, 1, 3, 4, 8] },
        major69Pentatonic: { label: "6/9", intervals: [0, 2, 4, 7, 9] },
        minor69Pentatonic: { label: "m6/9", intervals: [0, 2, 3, 7, 9] },
        minor6Minor9Pentatonic: { label: "m6/m9", intervals: [0, 1, 3, 7, 9] },
        halfDiminished6Minor9Pentatonic: { label: "Ø m6/m9", intervals: [0, 1, 3, 6, 9] },
        majorTriad: { label: "Triade majeure", intervals: [0, 4, 7] },
        minorTriad: { label: "Triade mineure", intervals: [0, 3, 7] },
        diminishedTriad: { label: "Triade diminuée", intervals: [0, 3, 6] },
        augmentedTriad: { label: "Triade augmentée", intervals: [0, 4, 8] },
        majorFlat5Triad: { label: "Triade majeure ♭5", intervals: [0, 4, 6] },
        sus4Triad: { label: "Sus4", intervals: [0, 5, 7] },
        major7Arpeggio: { label: "Maj7", intervals: [0, 4, 7, 11] },
        dominant7Arpeggio: { label: "7", intervals: [0, 4, 7, 10] },
        minor7Arpeggio: { label: "m7", intervals: [0, 3, 7, 10] },
        halfDiminishedArpeggio: { label: "m7♭5", intervals: [0, 3, 6, 10] },
        diminished7Arpeggio: { label: "°7", intervals: [0, 3, 6, 9] },
        major911Arpeggio: { label: "Δ9, 11", intervals: [0, 2, 4, 5, 7, 11] },
        dominant11Arpeggio: { label: "11", intervals: [0, 4, 5, 7, 10] },
        dominantFlat911Arpeggio: { label: "♭9, 11", intervals: [0, 1, 4, 5, 7, 10] },
        major9Sharp11Arpeggio: { label: "Δ9, ♯11", intervals: [0, 2, 4, 6, 7, 11] },
        dominantFlat9Flat11Arpeggio: { label: "♭9, ♭11", intervals: [0, 1, 4, 7, 10] }
    };
    const SPELLING_DEGREES = {
        ionian: [0,1,2,3,4,5,6], dorian: [0,1,2,3,4,5,6], phrygian: [0,1,2,3,4,5,6], lydian: [0,1,2,3,4,5,6], mixolydian: [0,1,2,3,4,5,6], aeolian: [0,1,2,3,4,5,6], locrian: [0,1,2,3,4,5,6],
        harmonicMinor: [0,1,2,3,4,5,6], locrianNatural6: [0,1,2,3,4,5,6], ionianSharp5: [0,1,2,3,4,5,6], dorianSharp4: [0,1,2,3,4,5,6], phrygianDominant: [0,1,2,3,4,5,6], lydianSharp2: [0,1,2,3,4,5,6], ultraLocrian: [0,1,2,3,4,5,6],
        melodicMinor: [0,1,2,3,4,5,6], dorianFlat2: [0,1,2,3,4,5,6], lydianAugmented: [0,1,2,3,4,5,6], lydianDominant: [0,1,2,3,4,5,6], mixolydianFlat6: [0,1,2,3,4,5,6], locrianNatural2: [0,1,2,3,4,5,6], altered: [0,1,2,3,4,5,6],
        harmonicMajor: [0,1,2,3,4,5,6], dorianFlat5: [0,1,2,3,4,5,6], phrygianFlat4: [0,1,2,3,4,5,6], lydianFlat3: [0,1,2,3,4,5,6], mixolydianFlat2: [0,1,2,3,4,5,6], lydianAugmentedSharp2: [0,1,2,3,4,5,6], locrianDoubleFlat7: [0,1,2,3,4,5,6],
        hungarianMinor: [0,1,2,3,4,5,6], hungarianMinorMode2: [0,1,2,3,4,5,6], hungarianMinorMode3: [0,1,2,3,4,5,6], hungarianMinorMode4: [0,1,2,3,4,5,6], hungarianMinorMode5: [0,1,2,3,4,5,6], hungarianMinorMode6: [0,1,2,3,4,5,6], hungarianMinorMode7: [0,1,2,3,4,5,6],
        minorPentatonic: [0,2,3,4,6], majorPentatonic: [0,1,2,4,5], dorianPentatonic: [0,1,2,4,6], phrygianPentatonic: [0,1,3,4,6], lydianPentatonic: [0,1,2,3,5], mixolydianPentatonic: [0,1,3,4,6], locrianPentatonic: [0,1,2,4,6],
        harmonicMinorPentatonic: [0,2,3,4,6], phrygianDominantPentatonic: [0,1,2,4,6], lydianSharp2Pentatonic: [0,1,2,3,6], dorianSharp4Pentatonic: [0,1,2,3,6], locrianNatural6Pentatonic: [0,1,2,4,5], alteredDoubleFlat7Pentatonic: [0,1,2,3,4],
        major69Pentatonic: [0,1,2,4,5], minor69Pentatonic: [0,1,2,4,5], minor6Minor9Pentatonic: [0,1,2,4,5], halfDiminished6Minor9Pentatonic: [0,1,2,4,5],
        majorTriad: [0,2,4], minorTriad: [0,2,4], diminishedTriad: [0,2,4], augmentedTriad: [0,2,4], majorFlat5Triad: [0,2,4], sus4Triad: [0,3,4],
        major7Arpeggio: [0,2,4,6], dominant7Arpeggio: [0,2,4,6], minor7Arpeggio: [0,2,4,6], halfDiminishedArpeggio: [0,2,4,6], diminished7Arpeggio: [0,2,4,6],
        major911Arpeggio: [0,1,2,3,4,6], dominant11Arpeggio: [0,2,3,4,6], dominantFlat911Arpeggio: [0,1,2,3,4,6], major9Sharp11Arpeggio: [0,1,2,3,4,6], dominantFlat9Flat11Arpeggio: [0,1,3,4,6]
    };
    // Les sept doigtés 3-notes-par-corde du PDF « Gamme Majeure ».
    // Les tableaux sont rangés corde 1 → corde 6 et indiquent les écarts depuis la tonique de chaque mode.
    const SEVEN_MODE_ORDER = ["ionian", "dorian", "phrygian", "lydian", "mixolydian", "aeolian", "locrian"];
    const PENTATONIC_IDS = new Set([
        "minorPentatonic", "majorPentatonic", "dorianPentatonic", "phrygianPentatonic", "lydianPentatonic", "mixolydianPentatonic", "locrianPentatonic",
        "harmonicMinorPentatonic", "phrygianDominantPentatonic", "lydianSharp2Pentatonic", "dorianSharp4Pentatonic", "locrianNatural6Pentatonic", "alteredDoubleFlat7Pentatonic"
    ]);
    const SEVEN_POSITION_SHAPES = [
        [[0,2,4],[0,2,4],[-1,1,2],[-1,1,2],[-1,0,2],[0,2]],
        [[0,2,3],[0,2,3],[-1,0,2],[-1,0,2],[-2,0,2],[0,2]],
        [[0,1,3],[0,1,3],[-2,0,2],[-2,0,2],[-2,0,2],[0,1]],
        [[0,2,4],[0,2,4],[-1,1,3],[-1,1,2],[-1,1,2],[0,2]],
        [[0,2,4],[0,2,4],[-1,1,2],[-1,0,2],[-1,0,2],[0,2]],
        [[0,2,3],[0,2,3],[-1,0,2],[-2,0,2],[-2,0,2],[0,2]],
        [[0,1,3],[0,1,3],[-2,0,2],[-2,0,2],[-2,0,1],[0,1]]
    ];
    let layers = [{ id: crypto.randomUUID(), root: 9, formula: "aeolian", color: PALETTE[0], visible: true, position: "all", exportBoards: [true, false, false] }];
    let layerCount = 1;
    let labelMode = "note";
    let analysisMode = false;
    let analysisNotes = new Set();
    let analysisAccidentalPreference = "sharp";

    const original = document.querySelector(".understand-content");
    const content = document.createElement("main");
    content.className = "understand-content fretboard-page";
    content.innerHTML = `
        <section class="fretboard-hero">
            <p class="eyebrow">OUTIL VISUEL</p>
            <h2>Fretboard</h2>
            <p>Superpose tes gammes, pentatoniques et triades. Les lignes relient les positions d’un même calque pour lire le manche plus naturellement.</p>
        </section>
        <section class="fretboard-tool" aria-label="Manche de guitare interactif">
            <div class="fretboard-toolbar">
                <div class="fretboard-control"><label for="fretboardRoot">Fondamentale</label><select id="fretboardRoot"></select></div>
                <div class="fretboard-control fretboard-control--wide"><label for="fretboardFormula">Calque à ajouter</label><select id="fretboardFormula"></select></div>
                <div class="fretboard-control"><label for="fretboardLabelMode">Afficher</label><select id="fretboardLabelMode"><option value="note">Notes</option><option value="degree">Degrés</option></select></div>
                <div class="fretboard-control"><label for="fretboardPosition">Position</label><select id="fretboardPosition"><option value="all">Manche entier</option><option value="1">Position 1</option><option value="2">Position 2</option><option value="3">Position 3</option><option value="4">Position 4</option><option value="5">Position 5</option></select></div>
                <button type="button" id="fretboardAddLayer" class="fretboard-add">+ Ajouter au manche</button>
            </div>
            <div id="fretboardLayers" class="fretboard-layers" aria-live="polite"></div>
            <div class="fretboard-export">
                <div><strong>Export PDF</strong><span>Répartis les calques entre les trois manches avec ①, ② et ③, puis exporte.</span></div>
                <button type="button" id="fretboardExport" class="fretboard-export__button">Aperçu avant export PDF</button>
            </div>
            <div class="fretboard-workspace">
                <div class="fretboard-neck-wrap">
                    <div id="fretboardNeck" class="fretboard-neck" aria-label="Manche de guitare, douze cases"></div>
                    <svg id="fretboardPaths" class="fretboard-paths" aria-hidden="true"></svg>
                    <div id="fretboardDots" class="fretboard-dots"></div>
                </div>
                <div class="fretboard-numbers"><span></span>${Array.from({length: FRET_COUNT}, (_, index) => `<span>${index + 1}</span>`).join("")}</div>
            </div>
            <p id="fretboardPositionInfo" class="fretboard-hint">Chaque calque peut avoir sa propre position. Seules les formes isolées sont reliées.</p>
            <section class="fretboard-analyzer" aria-labelledby="fretboardAnalyzerTitle">
                <div class="fretboard-analyzer__heading"><div><p class="eyebrow">ANALYSER</p><h3 id="fretboardAnalyzerTitle">Retrouver une gamme</h3></div><p>Choisis les notes par nom ou active la sélection sur le manche.</p></div>
                <div id="fretboardAnalysisNotes" class="fretboard-analysis-notes" aria-label="Notes à analyser"></div>
                <div class="fretboard-analyzer__actions"><button type="button" id="fretboardNeckSelect" aria-pressed="false">Sélectionner sur le manche</button><button type="button" id="fretboardAnalysisAccidentals" class="fretboard-analysis-accidentals">Afficher les ♭</button><button type="button" id="fretboardAnalysisClear" class="fretboard-analysis-clear">Effacer</button></div>
                <output id="fretboardAnalysisResult" class="fretboard-analysis-result" aria-live="polite">Choisis au moins deux notes pour lancer l’analyse.</output>
            </section>
        </section>`;
    original.replaceWith(content);
    document.title = "NØrivΔ — Fretboard";
    document.querySelectorAll(".subtitle-link").forEach(link => link.classList.toggle("subtitle-link--active", link.href.includes("view=fretboard")));

    const rootSelect = document.getElementById("fretboardRoot");
    const formulaSelect = document.getElementById("fretboardFormula");
    const labelModeSelect = document.getElementById("fretboardLabelMode");
    const positionSelect = document.getElementById("fretboardPosition");
    rootSelect.innerHTML = NOTE_NAMES.map((note, value) => `<option value="${value}"${value === 9 ? " selected" : ""}>${note}</option>`).join("");
    const FORMULA_GROUPS = [
        ["Modes grecs", ["ionian", "dorian", "phrygian", "lydian", "mixolydian", "aeolian", "locrian"]],
        ["Modes mineurs harmoniques", ["harmonicMinor", "locrianNatural6", "ionianSharp5", "dorianSharp4", "phrygianDominant", "lydianSharp2", "ultraLocrian"]],
        ["Modes mineurs mélodiques", ["melodicMinor", "dorianFlat2", "lydianAugmented", "lydianDominant", "mixolydianFlat6", "locrianNatural2", "altered"]],
        ["Modes majeurs harmoniques", ["harmonicMajor", "dorianFlat5", "phrygianFlat4", "lydianFlat3", "mixolydianFlat2", "lydianAugmentedSharp2", "locrianDoubleFlat7"]],
        ["Modes mineurs hongrois", ["hungarianMinor", "hungarianMinorMode2", "hungarianMinorMode3", "hungarianMinorMode4", "hungarianMinorMode5", "hungarianMinorMode6", "hungarianMinorMode7"]],
        ["Pentatoniques · mineure naturelle", ["minorPentatonic", "majorPentatonic", "dorianPentatonic", "phrygianPentatonic", "lydianPentatonic", "mixolydianPentatonic", "locrianPentatonic"]],
        ["Pentatoniques · mineure harmonique", ["harmonicMinorPentatonic", "phrygianDominantPentatonic", "lydianSharp2Pentatonic", "dorianSharp4Pentatonic", "locrianNatural6Pentatonic", "alteredDoubleFlat7Pentatonic"]],
        ["Arpèges", ["majorTriad", "minorTriad", "diminishedTriad", "augmentedTriad", "majorFlat5Triad", "sus4Triad", "major7Arpeggio", "dominant7Arpeggio", "minor7Arpeggio", "halfDiminishedArpeggio", "diminished7Arpeggio", "major69Pentatonic", "minor69Pentatonic", "minor6Minor9Pentatonic", "halfDiminished6Minor9Pentatonic", "major911Arpeggio", "dominant11Arpeggio", "dominantFlat911Arpeggio", "major9Sharp11Arpeggio", "dominantFlat9Flat11Arpeggio"]]
    ];
    const SCALE_ANALYSIS_GROUPS = [
        ["Modes grecs", ["ionian", "dorian", "phrygian", "lydian", "mixolydian", "aeolian", "locrian"]],
        ["Modes mineurs harmoniques", ["harmonicMinor", "locrianNatural6", "ionianSharp5", "dorianSharp4", "phrygianDominant", "lydianSharp2", "ultraLocrian"]],
        ["Modes mineurs mélodiques", ["melodicMinor", "dorianFlat2", "lydianAugmented", "lydianDominant", "mixolydianFlat6", "locrianNatural2", "altered"]],
        ["Modes majeurs harmoniques", ["harmonicMajor", "dorianFlat5", "phrygianFlat4", "lydianFlat3", "mixolydianFlat2", "lydianAugmentedSharp2", "locrianDoubleFlat7"]],
        ["Modes mineurs hongrois", ["hungarianMinor", "hungarianMinorMode2", "hungarianMinorMode3", "hungarianMinorMode4", "hungarianMinorMode5", "hungarianMinorMode6", "hungarianMinorMode7"]],
        ["Pentatoniques · mineure naturelle", ["minorPentatonic", "majorPentatonic", "dorianPentatonic", "phrygianPentatonic", "lydianPentatonic", "mixolydianPentatonic", "locrianPentatonic"]],
        ["Pentatoniques · mineure harmonique", ["harmonicMinorPentatonic", "phrygianDominantPentatonic", "lydianSharp2Pentatonic", "dorianSharp4Pentatonic", "locrianNatural6Pentatonic", "alteredDoubleFlat7Pentatonic"]]
    ];
    const SCALE_ANALYSIS_IDS = SCALE_ANALYSIS_GROUPS.flatMap(([, ids]) => ids);
    formulaSelect.innerHTML = FORMULA_GROUPS.map(([group, ids]) => `<optgroup label="${group}">${ids.map(id => `<option value="${id}"${id === "aeolian" ? " selected" : ""}>${FORMULAS[id].label}</option>`).join("")}</optgroup>`).join("");

    function positionCount(formula) {
        if (SEVEN_MODE_ORDER.includes(formula)) return 7;
        if (PENTATONIC_IDS.has(formula)) return 5;
        return 0;
    }
    function positionOptions(formula, selected = "all") {
        const count = positionCount(formula);
        return `<option value="all"${selected === "all" ? " selected" : ""}>Manche entier</option>${Array.from({ length: count }, (_, index) => `<option value="${index + 1}"${String(index + 1) === String(selected) ? " selected" : ""}>Position ${index + 1}</option>`).join("")}`;
    }
    function updatePendingPositionOptions() {
        const previous = positionSelect.value;
        positionSelect.innerHTML = positionOptions(formulaSelect.value, previous);
    }
    updatePendingPositionOptions();

    function noteLabel(midi) { return NOTE_NAMES[(midi % 12 + 12) % 12]; }
    function rootLetterIndex(root) {
        return [0, 2, 4, 5, 7, 9, 11].indexOf(root) >= 0 ? NOTE_LETTERS.findIndex(letter => NATURAL_PITCHES[NOTE_LETTERS.indexOf(letter)] === root) :
            ({ 1: 0, 3: 1, 6: 3, 8: 4, 10: 5 }[root] ?? 0);
    }
    function spelledNote(layer, midi) {
        const interval = (midi - layer.root + 120) % 12;
        const intervalIndex = FORMULAS[layer.formula].intervals.indexOf(interval);
        if (intervalIndex < 0) return noteLabel(midi);
        const degree = (SPELLING_DEGREES[layer.formula] || [0])[intervalIndex] ?? 0;
        const letterIndex = (rootLetterIndex(layer.root) + degree) % 7;
        const natural = NATURAL_PITCHES[letterIndex];
        let alteration = ((midi % 12) - natural + 18) % 12 - 6;
        if (alteration > 2) alteration -= 12;
        if (alteration < -2) alteration += 12;
        return `${NOTE_LETTERS[letterIndex]}${alteration > 0 ? "♯".repeat(alteration) : "♭".repeat(-alteration)}`;
    }
    function degreeLabel(layer, midi) {
        const interval = (midi - layer.root + 120) % 12;
        return ["I", "♭II", "II", "♭III", "III", "IV", "♭V", "V", "♭VI", "VI", "♭VII", "VII"][interval];
    }
    function dotLabel(layer, midi) { return labelMode === "degree" ? degreeLabel(layer, midi) : spelledNote(layer, midi); }
    function playNote(midi) {
        const Context = window.AudioContext || window.webkitAudioContext;
        if (!Context) return;
        const context = window.__fretboardAudioContext || (window.__fretboardAudioContext = new Context());
        const time = context.currentTime;
        const frequency = 440 * Math.pow(2, (midi - 69) / 12);
        const gain = context.createGain();
        gain.gain.setValueAtTime(.0001, time);
        gain.gain.exponentialRampToValueAtTime(.13, time + .012);
        gain.gain.exponentialRampToValueAtTime(.0001, time + 1.1);
        gain.connect(context.destination);
        [1, 2, 3].forEach((harmonic, index) => {
            const oscillator = context.createOscillator();
            const overtone = context.createGain();
            oscillator.type = "triangle";
            oscillator.frequency.value = frequency * harmonic;
            overtone.gain.value = [1, .16, .05][index];
            oscillator.connect(overtone); overtone.connect(gain);
            oscillator.start(time); oscillator.stop(time + 1.12);
        });
    }

    function renderNeck() {
        const neck = document.getElementById("fretboardNeck");
        neck.innerHTML = "";
        TUNING.forEach((openMidi, stringIndex) => {
            const stringLabel = document.createElement("span");
            stringLabel.className = "fretboard-string-number";
            stringLabel.textContent = String(stringIndex + 1);
            neck.append(stringLabel);
            for (let fret = 1; fret <= FRET_COUNT; fret += 1) {
                const midi = openMidi + fret;
                const cell = document.createElement("button");
                cell.type = "button";
                cell.className = "fretboard-cell";
                cell.dataset.midi = String(midi);
                cell.dataset.string = String(stringIndex);
                cell.dataset.fret = String(fret);
                cell.setAttribute("aria-label", `Corde ${stringIndex + 1}, case ${fret} : ${noteLabel(midi)}`);
                cell.addEventListener("click", () => {
                    if (!analysisMode) { playNote(midi); return; }
                    const pitch = (midi % 12 + 12) % 12;
                    if (analysisNotes.has(pitch)) analysisNotes.delete(pitch); else analysisNotes.add(pitch);
                    renderAnalysis();
                });
                neck.append(cell);
            }
        });
    }

    const ANALYSIS_NOTE_NAMES = [
        ["C"], ["C♯", "D♭"], ["D"], ["D♯", "E♭"], ["E"], ["F"],
        ["F♯", "G♭"], ["G"], ["G♯", "A♭"], ["A"], ["A♯", "B♭"], ["B"]
    ];
    function spelledNoteMarkup(note) {
        const accidentalClass = note.includes("♯") ? "is-sharp" : note.includes("♭") ? "is-flat" : "is-natural";
        return `<span class="fretboard-note-name ${accidentalClass}">${note}</span>`;
    }
    function analysisNoteMarkup(pitch) {
        const names = ANALYSIS_NOTE_NAMES[(pitch % 12 + 12) % 12];
        return spelledNoteMarkup(names[analysisAccidentalPreference === "flat" && names.length > 1 ? 1 : 0]);
    }
    function formatAnalysisScale(root, formula) { return `${analysisNoteMarkup(root)} <span class="fretboard-analysis-result__formula">${FORMULAS[formula].label}</span>`; }
    function analysisCandidates() {
        const selected = [...analysisNotes];
        if (selected.length < 2) return [];
        return SCALE_ANALYSIS_IDS.flatMap(formula => Array.from({ length: 12 }, (_, root) => {
            const notes = new Set(FORMULAS[formula].intervals.map(interval => (root + interval) % 12));
            if (!selected.every(note => notes.has(note))) return null;
            return { root, formula, exact: selected.length === notes.size };
        }).filter(Boolean));
    }
    function showAnalysisScaleOnNeck(root, formula) {
        const existing = layers.find(layer => layer.root === root && layer.formula === formula && layer.position === "all");
        if (existing) {
            existing.visible = true;
        } else {
            layers.push({ id: crypto.randomUUID(), root, formula, color: PALETTE[layerCount % PALETTE.length], visible: true, position: "all", exportBoards: [true, false, false] });
            layerCount += 1;
        }
        renderAll();
    }
    function renderAnalysis() {
        const noteButtons = document.getElementById("fretboardAnalysisNotes");
        const neckModeButton = document.getElementById("fretboardNeckSelect");
        const accidentalsButton = document.getElementById("fretboardAnalysisAccidentals");
        const result = document.getElementById("fretboardAnalysisResult");
        if (!noteButtons || !result) return;
        noteButtons.innerHTML = "";
        NOTE_NAMES.forEach((note, pitch) => {
            const button = document.createElement("button");
            button.type = "button"; button.innerHTML = analysisNoteMarkup(pitch);
            button.className = analysisNotes.has(pitch) ? "is-selected" : "";
            button.setAttribute("aria-pressed", String(analysisNotes.has(pitch)));
            button.addEventListener("click", () => { if (analysisNotes.has(pitch)) analysisNotes.delete(pitch); else analysisNotes.add(pitch); renderAnalysis(); });
            noteButtons.append(button);
        });
        neckModeButton?.setAttribute("aria-pressed", String(analysisMode));
        neckModeButton.textContent = analysisMode ? "✓ Sélection sur le manche active" : "Sélectionner sur le manche";
        accidentalsButton.textContent = analysisAccidentalPreference === "sharp" ? "Afficher les ♭" : "Afficher les ♯";
        accidentalsButton.setAttribute("aria-label", analysisAccidentalPreference === "sharp" ? "Afficher les noms avec des bémols" : "Afficher les noms avec des dièses");
        document.querySelectorAll(".fretboard-cell").forEach(cell => {
            const pitch = Number(cell.dataset.midi) % 12;
            const selected = analysisNotes.has(pitch);
            const active = analysisMode && selected;
            const altered = ANALYSIS_NOTE_NAMES[pitch].length > 1;
            cell.classList.toggle("is-analysis-selected", active);
            cell.classList.toggle("is-analysis-sharp", active && altered && analysisAccidentalPreference === "sharp");
            cell.classList.toggle("is-analysis-flat", active && altered && analysisAccidentalPreference === "flat");
            cell.setAttribute("aria-pressed", analysisMode ? String(selected) : "false");
        });
        if (analysisNotes.size < 2) { result.textContent = "Choisis au moins deux notes pour lancer l’analyse."; return; }
        const candidates = analysisCandidates();
        const exact = candidates.filter(candidate => candidate.exact);
        const displayed = (exact.length ? exact : candidates).slice(0, 16);
        if (!displayed.length) { result.textContent = "Aucune des gammes proposées ne contient exactement cette sélection."; return; }
        const title = exact.length ? "Correspondance exacte par sons" : "Gammes compatibles avec cette sélection";
        const resultCards = displayed.map(candidate => {
            return `<div class="fretboard-analysis-result__candidate"><button type="button" data-analysis-root="${candidate.root}" data-analysis-formula="${candidate.formula}">${formatAnalysisScale(candidate.root, candidate.formula)}</button></div>`;
        }).join("");
        result.innerHTML = `<strong>${title}</strong><span>Notes choisies : ${[...analysisNotes].sort((a, b) => a - b).map(analysisNoteMarkup).join(" · ")}</span><div class="fretboard-analysis-result__candidates">${resultCards}</div>${displayed.length < candidates.length ? `<small>${candidates.length - displayed.length} autre${candidates.length - displayed.length > 1 ? "s" : ""} possibilité${candidates.length - displayed.length > 1 ? "s" : ""}.</small>` : ""}`;
        result.querySelectorAll("[data-analysis-root]").forEach(button => button.addEventListener("click", () => {
            const root = Number(button.dataset.analysisRoot);
            const formula = button.dataset.analysisFormula;
            rootSelect.value = String(root);
            formulaSelect.value = formula;
            positionSelect.value = "all";
            analysisNotes = new Set(FORMULAS[formula].intervals.map(interval => (root + interval) % 12));
            analysisMode = true;
            updatePendingPositionOptions();
            showAnalysisScaleOnNeck(root, formula);
            renderAnalysis();
        }));
    }

    function layerTitle(layer) { return `${noteLabel(layer.root)} ${FORMULAS[layer.formula].label.replace("Gamme ", "").replace("Pentatonique ", "penta ")}`; }
    function toggleExportBoard(layer, board) {
        layer.exportBoards ??= [false, false, false];
        layer.exportBoards[board] = !layer.exportBoards[board];
        renderLayers();
    }
    function moveLayer(index, direction) {
        const destination = index + direction;
        if (destination < 0 || destination >= layers.length) return;
        [layers[index], layers[destination]] = [layers[destination], layers[index]];
        renderAll();
    }
    function renderLayers() {
        const destination = document.getElementById("fretboardLayers");
        destination.innerHTML = "";
        layers.forEach(layer => {
            const tag = document.createElement("div");
            tag.className = "fretboard-layer" + (layer.visible ? "" : " is-hidden");
            tag.style.setProperty("--layer-color", layer.color);
            const index = layers.indexOf(layer);
            const exported = layer.exportBoards || [false, false, false];
            tag.innerHTML = `<span class="fretboard-layer__name"><i></i>${layerTitle(layer)}</span><button type="button" class="fretboard-layer__toggle" aria-label="${layer.visible ? "Masquer" : "Afficher"} ${layerTitle(layer)}" aria-pressed="${layer.visible}"><span></span></button><select class="fretboard-layer__position" aria-label="Position de ${layerTitle(layer)}">${positionOptions(layer.formula, layer.position)}</select><span class="fretboard-layer__export" aria-label="Inclure dans l’export"><button type="button" aria-pressed="${exported[0]}" title="Inclure dans le manche 1">①</button><button type="button" aria-pressed="${exported[1]}" title="Inclure dans le manche 2">②</button><button type="button" aria-pressed="${exported[2]}" title="Inclure dans le manche 3">③</button></span><span class="fretboard-layer__order"><button type="button" class="fretboard-layer__up" aria-label="Monter ${layerTitle(layer)}" ${index === 0 ? "disabled" : ""}>↑</button><button type="button" class="fretboard-layer__down" aria-label="Descendre ${layerTitle(layer)}" ${index === layers.length - 1 ? "disabled" : ""}>↓</button></span><button type="button" class="fretboard-layer__remove" aria-label="Supprimer ${layerTitle(layer)}">×</button>`;
            tag.querySelector(".fretboard-layer__toggle").addEventListener("click", () => { layer.visible = !layer.visible; renderAll(); });
            tag.querySelector(".fretboard-layer__position").addEventListener("change", (event) => { layer.position = event.target.value; renderAll(); });
            tag.querySelectorAll(".fretboard-layer__export button").forEach((button, board) => button.addEventListener("click", () => toggleExportBoard(layer, board)));
            tag.querySelector(".fretboard-layer__up").addEventListener("click", () => moveLayer(index, -1));
            tag.querySelector(".fretboard-layer__down").addEventListener("click", () => moveLayer(index, 1));
            tag.querySelector(".fretboard-layer__remove").addEventListener("click", () => { layers = layers.filter(item => item.id !== layer.id); renderAll(); });
            destination.append(tag);
        });
    }

    function shapeForPosition(layer) {
        if (layer.position === "all") return null;
        const position = Number(layer.position) - 1;
        const modeIndex = SEVEN_MODE_ORDER.indexOf(layer.formula);
        if (modeIndex >= 0) {
            const patternIndex = (modeIndex + position) % 7;
            const shift = FORMULAS[layer.formula].intervals[position];
            return SEVEN_POSITION_SHAPES[patternIndex].map(string => string.map(offset => offset + shift));
        }
        return null;
    }
    function pentatonicPositionCells(layer) {
        if (layer.position === "all" || !PENTATONIC_IDS.has(layer.formula)) return null;
        const intervals = FORMULAS[layer.formula].intervals;
        let degreeIndex = (Number(layer.position) - 1) % intervals.length;
        let previousMidi = -Infinity;
        const result = Array.from({ length: 6 }, () => []);

        // La lecture part de la corde 6 et monte toujours : 1-2-3-4-5, puis recommence.
        // Chaque degré est donc entendu une seule fois avant le suivant, même au changement de corde.
        for (let stringIndex = 5; stringIndex >= 0; stringIndex -= 1) {
            for (let note = 0; note < 2; note += 1) {
                const pitch = (layer.root + intervals[degreeIndex]) % 12;
                const cell = [...document.querySelectorAll(`.fretboard-cell[data-string="${stringIndex}"]`)]
                    .find(candidate => Number(candidate.dataset.midi) % 12 === pitch && Number(candidate.dataset.midi) > previousMidi);
                if (!cell) return null;
                result[stringIndex].push(cell);
                previousMidi = Number(cell.dataset.midi);
                degreeIndex = (degreeIndex + 1) % intervals.length;
            }
        }
        return result;
    }
    function cellsForLayer(layer, stringIndex) {
        const pentatonicCells = pentatonicPositionCells(layer);
        if (pentatonicCells) return pentatonicCells[stringIndex];
        const pitches = new Set(FORMULAS[layer.formula].intervals.map(interval => (layer.root + interval) % 12));
        const shape = shapeForPosition(layer);
        const rootOnLowE = ((layer.root - 4 + 12) % 12) || 12;
        const frets = shape ? new Set(shape[stringIndex].map(offset => rootOnLowE + offset).filter(fret => fret >= 1 && fret <= FRET_COUNT)) : null;
        const matchingCells = [...document.querySelectorAll(`.fretboard-cell[data-string="${stringIndex}"]`)]
            .filter(cell => pitches.has(Number(cell.dataset.midi) % 12))
            .filter(cell => !frets || frets.has(Number(cell.dataset.fret)));
        return matchingCells;
    }

    function drawPaths() {
        const wrap = document.querySelector(".fretboard-neck-wrap");
        const svg = document.getElementById("fretboardPaths");
        const bounds = wrap.getBoundingClientRect();
        svg.setAttribute("viewBox", `0 0 ${bounds.width} ${bounds.height}`);
        svg.setAttribute("width", bounds.width); svg.setAttribute("height", bounds.height);
        svg.innerHTML = "";
        // Le dernier calque de la liste reste visuellement sous les précédents : les flèches permettent donc de choisir le premier plan.
        layers.filter(layer => layer.visible).slice().reverse().forEach(layer => {
            if (layer.position === "all") return;
            const stringPaths = [];
            TUNING.forEach((_, stringIndex) => {
                const points = cellsForLayer(layer, stringIndex)
                    .map(cell => { const box = cell.getBoundingClientRect(); return [box.left - bounds.left + box.width / 2, box.top - bounds.top + box.height / 2]; });
                stringPaths.push(points);
                if (points.length < 2) return;
                const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
                path.setAttribute("d", `M ${points.map(point => point.join(" ")).join(" L ")}`);
                path.setAttribute("stroke", layer.color); path.setAttribute("stroke-width", "3.2");
                path.setAttribute("stroke-linecap", "round"); path.setAttribute("stroke-linejoin", "round");
                path.setAttribute("fill", "none"); path.setAttribute("opacity", ".9");
                svg.append(path);
            });
            // Les cases communes deviennent des colonnes : aucune diagonale ne traverse la position.
            const columns = new Map();
            stringPaths.flat().forEach(point => {
                const key = Math.round(point[0]);
                columns.set(key, [...(columns.get(key) || []), point]);
            });
            columns.forEach(points => {
                if (points.length < 2) return;
                const ordered = points.slice().sort((a, b) => a[1] - b[1]);
                const column = document.createElementNS("http://www.w3.org/2000/svg", "path");
                column.setAttribute("d", `M ${ordered[0].join(" ")} L ${ordered[ordered.length - 1].join(" ")}`);
                column.setAttribute("stroke", layer.color); column.setAttribute("stroke-width", "2.7");
                column.setAttribute("stroke-linecap", "round"); column.setAttribute("fill", "none"); column.setAttribute("opacity", ".9");
                svg.append(column);
            });
        });
    }

    function renderDots() {
        const destination = document.getElementById("fretboardDots");
        destination.innerHTML = "";
        layers.filter(layer => layer.visible).slice().reverse().forEach(layer => {
            const index = layers.indexOf(layer);
            TUNING.forEach((_, stringIndex) => cellsForLayer(layer, stringIndex).forEach(cell => {
                const dot = document.createElement("span");
                const isRoot = Number(cell.dataset.midi) % 12 === layer.root;
                dot.className = "fretboard-dot" + (isRoot ? " is-root" : "");
                dot.style.setProperty("--layer-color", layer.color);
                dot.style.setProperty("--dot-offset", `${(index - (layers.length - 1) / 2) * 3}px`);
                dot.textContent = dotLabel(layer, Number(cell.dataset.midi));
                dot.style.gridColumn = String(Number(cell.dataset.fret) + 1);
                dot.style.gridRow = String(Number(cell.dataset.string) + 1);
                destination.append(dot);
            }));
        });
    }
    function renderAll() { renderLayers(); renderDots(); requestAnimationFrame(drawPaths); }

    function exportCells(layer, stringIndex) {
        return cellsForLayer(layer, stringIndex).map(cell => ({
            fret: Number(cell.dataset.fret), midi: Number(cell.dataset.midi), string: stringIndex
        }));
    }
    function exportFretboard(board) {
        const exportLayers = layers.filter(layer => layer.visible && (layer.exportBoards || [])[board]);
        const noteSets = exportLayers.map(layer => ({ layer, notes: Array.from({ length: 6 }, (_, string) => exportCells(layer, string)).flat() }));
        const selectedFrets = noteSets.flatMap(item => item.notes.map(note => note.fret));
        const startFret = selectedFrets.length ? Math.max(1, Math.min(...selectedFrets) - 1) : 1;
        const endFret = selectedFrets.length ? Math.min(FRET_COUNT, Math.max(...selectedFrets) + 1) : 12;
        const fretCount = endFret - startFret + 1;
        const left = 42, top = 34, cellWidth = 52, rowHeight = 29;
        const width = left * 2 + fretCount * cellWidth, height = top + rowHeight * 6 + 26;
        const line = (x1, y1, x2, y2, attrs = "") => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" ${attrs}/>`;
        const strings = Array.from({ length: 6 }, (_, string) => line(left, top + rowHeight * (string + .5), left + cellWidth * fretCount, top + rowHeight * (string + .5), `stroke="#d7d0c4" stroke-width="1.8"`)).join("");
        const frets = Array.from({ length: fretCount + 1 }, (_, fret) => line(left + fret * cellWidth, top, left + fret * cellWidth, top + rowHeight * 6, `stroke="#60412d" stroke-width="${fret === 0 ? 4 : 1.5}"`)).join("");
        const numbers = Array.from({ length: fretCount }, (_, index) => `<text x="${left + cellWidth * (index + .5)}" y="${top + rowHeight * 6 + 20}" text-anchor="middle" class="fret-number">${startFret + index}</text>`).join("");
        const dots = noteSets.flatMap(({ layer, notes }) => notes.map(note => {
            const x = left + cellWidth * (note.fret - startFret + .5), y = top + rowHeight * (note.string + .5);
            const root = note.midi % 12 === layer.root;
            return `<circle cx="${x}" cy="${y}" r="12" fill="${root ? "#d94c50" : layer.color}" stroke="#fff" stroke-width="1"/><text x="${x}" y="${y + 3.5}" text-anchor="middle" class="note-label">${dotLabel(layer, note.midi)}</text>`;
        })).join("");
        const legend = exportLayers.length ? exportLayers.map(layer => `<span><i style="background:${layer.color}"></i>${layerTitle(layer)} · ${layer.position === "all" ? "manche entier" : "position " + layer.position}</span>`).join("") : "<span>Aucun calque sélectionné</span>";
        return `<section class="print-neck"><h2>Manche ${board + 1}</h2><div class="print-legend">${legend}</div><svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Manche ${board + 1}"><rect x="${left}" y="${top}" width="${cellWidth * fretCount}" height="${rowHeight * 6}" rx="3" fill="#4d2c1c"/>${frets}${strings}${dots}${numbers}</svg></section>`;
    }
    function exportPdf() {
        // Ne pas réserver de place aux manches sans notes : un seul manche peut ainsi
        // accueillir plusieurs calques superposés sans produire deux pages vides.
        const boards = [0, 1, 2].filter(board => layers.some(layer => {
            if (!layer.visible || !(layer.exportBoards || [])[board]) return false;
            return Array.from({ length: 6 }, (_, string) => exportCells(layer, string)).some(notes => notes.length);
        }));
        const exportedBoards = boards.length ? boards : [0];
        const necks = exportedBoards.map(exportFretboard).join("");
        localStorage.setItem("norivFretboardPrint", `<header><h1>NØrivΔ · Fretboard</h1><p>Positions superposées · ${new Date().toLocaleDateString("fr-FR")}</p></header><main class="print-necks print-necks--${exportedBoards.length}" style="--neck-count:${exportedBoards.length}">${necks}</main>`);
        window.open("fretboard-export.html", "_blank");
    }

    document.getElementById("fretboardAddLayer").addEventListener("click", () => {
        const root = Number(rootSelect.value), formula = formulaSelect.value;
        if (layers.some(layer => layer.root === root && layer.formula === formula && layer.position === positionSelect.value)) return;
        layers.push({ id: crypto.randomUUID(), root, formula, color: PALETTE[layerCount % PALETTE.length], visible: true, position: positionSelect.value, exportBoards: [true, false, false] });
        layerCount += 1; renderAll();
    });
    labelModeSelect.addEventListener("change", () => { labelMode = labelModeSelect.value; renderDots(); });
    formulaSelect.addEventListener("change", updatePendingPositionOptions);
    document.getElementById("fretboardExport").addEventListener("click", exportPdf);
    document.getElementById("fretboardNeckSelect").addEventListener("click", () => { analysisMode = !analysisMode; renderAnalysis(); });
    document.getElementById("fretboardAnalysisAccidentals").addEventListener("click", () => { analysisAccidentalPreference = analysisAccidentalPreference === "sharp" ? "flat" : "sharp"; renderAnalysis(); });
    document.getElementById("fretboardAnalysisClear").addEventListener("click", () => { analysisNotes.clear(); renderAnalysis(); });
    window.addEventListener("resize", () => requestAnimationFrame(drawPaths));
    renderNeck(); renderAll(); renderAnalysis();
})();
