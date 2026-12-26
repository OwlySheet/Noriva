// Exercices de construction : validation par classes de hauteurs, quel que soit le voicing choisi.
(() => {
    if (new URLSearchParams(location.search).get("view") !== "exercise") return;

    const NOTE_NAMES = ["C", "C♯", "D", "E♭", "E", "F", "F♯", "G", "A♭", "A", "B♭", "B"];
    const ROOTS = [
        { name: "A♭", pitch: 8, accidental: "flat" }, { name: "B♭", pitch: 10, accidental: "flat" }, { name: "C♭", pitch: 11, accidental: "flat" }, { name: "D♭", pitch: 1, accidental: "flat" }, { name: "E♭", pitch: 3, accidental: "flat" }, { name: "F♭", pitch: 4, accidental: "flat" }, { name: "G♭", pitch: 6, accidental: "flat" },
        { name: "A", pitch: 9, accidental: "natural" }, { name: "B", pitch: 11, accidental: "natural" }, { name: "C", pitch: 0, accidental: "natural" }, { name: "D", pitch: 2, accidental: "natural" }, { name: "E", pitch: 4, accidental: "natural" }, { name: "F", pitch: 5, accidental: "natural" }, { name: "G", pitch: 7, accidental: "natural" },
        { name: "A♯", pitch: 10, accidental: "sharp" }, { name: "B♯", pitch: 0, accidental: "sharp" }, { name: "C♯", pitch: 1, accidental: "sharp" }, { name: "D♯", pitch: 3, accidental: "sharp" }, { name: "E♯", pitch: 5, accidental: "sharp" }, { name: "F♯", pitch: 6, accidental: "sharp" }, { name: "G♯", pitch: 8, accidental: "sharp" },
        { name: "A♭♭", pitch: 7, accidental: "double-flat" }, { name: "B♭♭", pitch: 9, accidental: "double-flat" }, { name: "C♭♭", pitch: 10, accidental: "double-flat" }, { name: "D♭♭", pitch: 0, accidental: "double-flat" }, { name: "E♭♭", pitch: 2, accidental: "double-flat" }, { name: "F♭♭", pitch: 3, accidental: "double-flat" }, { name: "G♭♭", pitch: 5, accidental: "double-flat" },
        { name: "A♯♯", pitch: 11, accidental: "double-sharp" }, { name: "B♯♯", pitch: 1, accidental: "double-sharp" }, { name: "C♯♯", pitch: 2, accidental: "double-sharp" }, { name: "D♯♯", pitch: 4, accidental: "double-sharp" }, { name: "E♯♯", pitch: 6, accidental: "double-sharp" }, { name: "F♯♯", pitch: 7, accidental: "double-sharp" }, { name: "G♯♯", pitch: 9, accidental: "double-sharp" }
    ];
    const CHORDS = {
        major: ["Majeur", [0, 4, 7]], minor: ["m", [0, 3, 7]], majorFlat5: ["M♭5", [0, 4, 6]], diminished: ["°", [0, 3, 6]], augmented: ["+", [0, 4, 8]], sus2: ["sus2", [0, 2, 7]], sus4: ["sus4", [0, 5, 7]],
        maj7: ["Δ", [0, 4, 7, 11]], maj7Flat5: ["Δ♭5", [0, 4, 6, 11]], maj7Sharp5: ["Δ+", [0, 4, 8, 11]], dominant7: ["7", [0, 4, 7, 10]], minor7: ["-7", [0, 3, 7, 10]], minor6: ["-6", [0, 3, 7, 9]], halfDim: ["ø", [0, 3, 6, 10]], dim7: ["°7", [0, 3, 6, 9]], minorMaj7: ["-Δ", [0, 3, 7, 11]],
        add4: ["add4", [0, 4, 5, 7]], add11: ["add11", [0, 4, 5, 7]], add9: ["add9", [0, 2, 4, 7]], add13: ["add13", [0, 4, 7, 9]],
        six9: ["6/9", [0, 2, 4, 7, 9]], minor9: ["-9", [0, 2, 3, 7, 10]], major9: ["Δ9", [0, 2, 4, 7, 11]], dominant9: ["9", [0, 2, 4, 7, 10]], dominantSharp9: ["7♯9", [0, 3, 4, 7, 10]], dominantFlat9: ["7♭9", [0, 1, 4, 7, 10]],
        minor11: ["-11", [0, 3, 5, 7, 10]], majorSharp11: ["Δ9♯11", [0, 2, 4, 6, 7, 11]], dominant11: ["11", [0, 4, 5, 7, 10]], dominantSharp11: ["7♯11", [0, 2, 4, 6, 7, 10]], dominantFlat11: ["7♭11", [0, 4, 7, 10]],
        minor13: ["-13", [0, 3, 7, 9, 10]], dominant13: ["13", [0, 4, 7, 9, 10]], dominantFlat13: ["7♭13", [0, 4, 7, 8, 10]]
    };
    const CHORD_GROUPS = [
        ["Triades · sus · add", ["major", "minor", "majorFlat5", "diminished", "augmented", "sus2", "sus4", "add4", "add11", "add9", "add13"]],
        ["Accords de 7e", ["maj7", "maj7Flat5", "maj7Sharp5", "dominant7", "minor7", "minor6", "minorMaj7", "halfDim", "dim7"]],
        ["Extensions · 9e", ["six9", "minor9", "major9", "dominant9", "dominantSharp9", "dominantFlat9"]],
        ["Extensions · 11e", ["minor11", "majorSharp11", "dominant11", "dominantSharp11", "dominantFlat11"]],
        ["Extensions · 13e", ["minor13", "dominant13", "dominantFlat13"]]
    ];
    const CHORD_DEGREES = {
        major: [0,2,4], minor: [0,2,4], majorFlat5: [0,2,4], diminished: [0,2,4], augmented: [0,2,4], sus2: [0,1,4], sus4: [0,3,4],
        add4: [0,2,3,4], add11: [0,2,3,4], add9: [0,1,2,4], add13: [0,2,4,5],
        maj7: [0,2,4,6], maj7Flat5: [0,2,4,6], maj7Sharp5: [0,2,4,6], dominant7: [0,2,4,6], minor7: [0,2,4,6], minor6: [0,2,4,5], halfDim: [0,2,4,6], dim7: [0,2,4,6], minorMaj7: [0,2,4,6],
        six9: [0,1,2,4,5], minor9: [0,1,2,4,6], major9: [0,1,2,4,6], dominant9: [0,1,2,4,6], dominantSharp9: [0,2,2,4,6], dominantFlat9: [0,1,2,4,6],
        minor11: [0,2,3,4,6], majorSharp11: [0,1,2,3,4,6], dominant11: [0,2,3,4,6], dominantSharp11: [0,1,2,3,4,6], dominantFlat11: [0,2,4,6],
        minor13: [0,2,4,5,6], dominant13: [0,2,4,5,6], dominantFlat13: [0,2,4,5,6]
    };
    const SCALES = {
        ionian: ["Ionien", [0, 2, 4, 5, 7, 9, 11]], dorian: ["Dorien", [0, 2, 3, 5, 7, 9, 10]], phrygian: ["Phrygien", [0, 1, 3, 5, 7, 8, 10]], lydian: ["Lydien", [0, 2, 4, 6, 7, 9, 11]], mixolydian: ["Mixolydien", [0, 2, 4, 5, 7, 9, 10]], aeolian: ["Éolien", [0, 2, 3, 5, 7, 8, 10]], locrian: ["Locrien", [0, 1, 3, 5, 6, 8, 10]],
        harmonicMinor: ["Mineure harmonique", [0, 2, 3, 5, 7, 8, 11]], phrygianDominant: ["Phrygien dominant", [0, 1, 4, 5, 7, 8, 10]], lydianSharp2: ["Lydien ♯2", [0, 3, 4, 6, 7, 9, 11]], dorianSharp4: ["Dorien ♯4", [0, 2, 3, 6, 7, 9, 10]], locrianNatural6: ["Locrien ♮6", [0, 1, 3, 5, 6, 9, 10]],
        melodicMinor: ["Mineure mélodique", [0, 2, 3, 5, 7, 9, 11]], dorianFlat2: ["Dorien ♭2", [0, 1, 3, 5, 7, 9, 10]], lydianAugmented: ["Lydien augmenté", [0, 2, 4, 6, 8, 9, 11]], lydianDominant: ["Lydien dominant", [0, 2, 4, 6, 7, 9, 10]], mixolydianFlat6: ["Mixolydien ♭6", [0, 2, 4, 5, 7, 8, 10]], locrianNatural2: ["Locrien ♮2", [0, 2, 3, 5, 6, 8, 10]], altered: ["Altérée", [0, 1, 3, 4, 6, 8, 10]],
        harmonicMajor: ["Majeure harmonique · Ionien ♭6", [0, 2, 4, 5, 7, 8, 11]], dorianFlat5: ["Dorien ♭5", [0, 2, 3, 5, 6, 9, 10]], phrygianFlat4: ["Phrygien ♭4", [0, 1, 3, 4, 7, 8, 10]], lydianFlat3: ["Lydien ♭3", [0, 2, 3, 6, 7, 9, 11]], mixolydianFlat2: ["Mixolydien ♭2", [0, 1, 4, 5, 7, 9, 10]], lydianAugmentedSharp2: ["Lydien augmenté ♯2", [0, 3, 4, 6, 8, 9, 10]], locrianDoubleFlat7: ["Locrien ♭♭7", [0, 1, 3, 5, 6, 8, 9]],
        lydianSharp2Sharp6: ["Lydien ♯2 · ♯6", [0, 3, 4, 6, 7, 10, 11]], ultraphrygian: ["Ultraphrygien", [0, 1, 3, 4, 7, 8, 9]], hungarianMinor: ["Mineure hongroise", [0, 2, 3, 6, 7, 8, 11]], oriental: ["Oriental", [0, 1, 4, 5, 6, 9, 10]], ionianAugmentedSharp2: ["Ionien augmenté ♯2", [0, 3, 4, 5, 8, 9, 11]], locrianDoubleFlat3DoubleFlat7: ["Locrien ♭♭3 · ♭♭7", [0, 1, 2, 5, 6, 8, 9]], byzantine: ["Byzantin · Double harmonique majeur", [0, 1, 3, 5, 7, 8, 11]],
        minorPentatonic: ["Pentatonique mineure", [0, 3, 5, 7, 10]], majorPentatonic: ["Pentatonique majeure", [0, 2, 4, 7, 9]]
    };
    let activeKind = "chord", current = null, selected = new Set();
    const original = document.querySelector(".understand-content");
    // Les doubles altérations servent à orthographier une réponse, jamais de fondamentale.
    const rootChecks = ["sharp", "natural", "flat"].map(accidental => `<div class="construction-root-column">${ROOTS.map((root, id) => root.accidental === accidental ? `<label><input type="checkbox" value="${id}" data-accidental="${root.accidental}" checked>${root.name}</label>` : "").join("")}</div>`).join("");
    const filterChecks = (items) => Object.entries(items).map(([id, [label]]) => `<label><input type="checkbox" value="${id}" checked>${label}</label>`).join("");
    const chordFilterChecks = () => CHORD_GROUPS.map(([title, ids], index) => `<div class="construction-type-group"><div class="construction-type-group__head"><span>${title}</span><button type="button" data-chord-group="${index}" aria-pressed="true">Tout</button></div>${ids.map(id => `<label><input type="checkbox" value="${id}" checked>${CHORDS[id][0]}</label>`).join("")}</div>`).join("");
    const SCALE_GROUPS = [
        ["Modes grecs", ["ionian", "dorian", "phrygian", "lydian", "mixolydian", "aeolian", "locrian"]],
        ["Modes mineurs harmoniques", ["harmonicMinor", "locrianNatural6", "dorianSharp4", "phrygianDominant", "lydianSharp2"]],
        ["Modes mineurs mélodiques", ["melodicMinor", "dorianFlat2", "lydianAugmented", "lydianDominant", "mixolydianFlat6", "locrianNatural2", "altered"]],
        ["Modes majeurs harmoniques", ["harmonicMajor", "dorianFlat5", "phrygianFlat4", "lydianFlat3", "mixolydianFlat2", "lydianAugmentedSharp2", "locrianDoubleFlat7"]],
        ["Modes mineurs hongrois", ["lydianSharp2Sharp6", "ultraphrygian", "hungarianMinor", "oriental", "ionianAugmentedSharp2", "locrianDoubleFlat3DoubleFlat7", "byzantine"]],
        ["Pentatoniques", ["minorPentatonic", "majorPentatonic"]]
    ];
    const CONSTRUCTION_PRESETS = {
        chord: {
            beginner: ["major", "minor", "sus2", "sus4", "dominant7", "maj7", "minor7", "halfDim"],
            intermediate: ["major", "minor", "sus2", "sus4", "dominant7", "maj7", "minor7", "halfDim", "diminished", "augmented", "add13", "majorFlat5", "add4", "add11", "add9", "maj7Flat5", "maj7Sharp5", "minor9", "major9", "dominant9", "dominantSharp9"],
            advanced: Object.keys(CHORDS)
        },
        scale: {
            beginner: ["ionian", "dorian", "phrygian", "lydian", "mixolydian", "aeolian", "locrian", "minorPentatonic", "majorPentatonic"],
            intermediate: ["ionian", "dorian", "phrygian", "lydian", "mixolydian", "aeolian", "locrian", "minorPentatonic", "majorPentatonic", "harmonicMinor", "locrianNatural6", "dorianSharp4", "phrygianDominant", "lydianSharp2", "melodicMinor", "dorianFlat2", "lydianAugmented", "lydianDominant", "mixolydianFlat6", "locrianNatural2", "altered"],
            advanced: Object.keys(SCALES)
        }
    };
    const PRESET_ROOTS = {
        beginner: ["A", "B♭", "B", "C", "D", "E", "F", "F♯", "G"],
        intermediate: ROOTS.filter(root => ["natural", "sharp", "flat"].includes(root.accidental)).map(root => root.name),
        advanced: ROOTS.filter(root => ["natural", "sharp", "flat"].includes(root.accidental)).map(root => root.name)
    };
    const scaleFilterChecks = () => SCALE_GROUPS.map(([title, ids]) => `<div class="construction-type-group"><div class="construction-type-group__head"><span>${title}</span></div>${ids.map(id => `<label><input type="checkbox" value="${id}" checked>${SCALES[id][0]}</label>`).join("")}</div>`).join("");
    const content = document.createElement("main");
    content.className = "understand-content construction-page";
    content.innerHTML = `<section class="construction-hero"><p class="eyebrow">PRATIQUE</p><h2>Exercice</h2><p>Construis les accords et les gammes note par note. Les paramètres définissent exactement les éléments que l’exercice peut générer.</p></section><section class="construction-tool"><div class="construction-tabs" role="tablist"><button type="button" data-kind="chord" class="is-active" role="tab">Construire un accord</button><button type="button" data-kind="scale" role="tab">Construire une gamme</button></div><div class="construction-presets" aria-label="Niveau de difficulté"><span>Niveau</span><button type="button" data-construction-preset="beginner">Débutant</button><button type="button" data-construction-preset="intermediate">Intermédiaire</button><button type="button" data-construction-preset="advanced">Avancé</button></div><div class="construction-settings"><fieldset><legend>Fondamentales</legend><div class="construction-checks construction-root-checks" id="rootFilters">${rootChecks}</div><div class="construction-alterations"><span>Altérations</span><label><input type="checkbox" value="natural" checked>Naturelles</label><label><input type="checkbox" value="sharp" checked>Dièses</label><label><input type="checkbox" value="flat" checked>Bémols</label></div><button type="button" id="rootsAll" class="construction-text-button">Tout sélectionner</button></fieldset><fieldset><legend id="typeLegend">Types d’accords</legend><label class="construction-select-all"><input type="checkbox" id="typesAll" checked>Tout sélectionner</label><div class="construction-checks construction-checks--types" id="typeFilters">${chordFilterChecks()}</div></fieldset></div><div class="construction-question"><p class="eyebrow">À CONSTRUIRE</p><output id="constructionTarget">—</output><div class="construction-question__actions"><button type="button" id="constructionGenerate">Nouvel exercice</button><button type="button" id="constructionExport" class="construction-export">Exporter 10 exercices</button></div></div><div class="construction-answer"><p>Sélectionne les notes de ta réponse</p><div id="constructionNotes" class="construction-notes"></div><div class="construction-actions"><button type="button" id="constructionValidate">Valider</button><button type="button" id="constructionClear" class="construction-secondary">Effacer</button></div><output id="constructionFeedback" aria-live="polite"></output></div></section>`;
    original.replaceWith(content);
    document.title = "NØrivΔ — Exercice";
    document.querySelectorAll(".subtitle-link").forEach(link => link.classList.toggle("subtitle-link--active", link.href.includes("view=exercise")));

    const byId = (id) => document.getElementById(id);
    let nextExerciseTimer;
    function applyPreset(level) {
        const rootNames = new Set(PRESET_ROOTS[level]);
        const types = new Set(CONSTRUCTION_PRESETS[activeKind][level]);
        document.querySelectorAll("#rootFilters input").forEach(input => { input.checked = rootNames.has(ROOTS[Number(input.value)].name); });
        document.querySelectorAll(".construction-alterations input").forEach(input => {
            input.checked = ROOTS.some(root => rootNames.has(root.name) && root.accidental === input.value);
        });
        byId("typeFilters").querySelectorAll("input").forEach(input => { input.checked = types.has(input.value); });
        byId("typesAll").checked = types.size === byId("typeFilters").querySelectorAll("input").length;
        document.querySelectorAll("[data-chord-group]").forEach(button => {
            const inputs = CHORD_GROUPS[Number(button.dataset.chordGroup)][1].map(id => byId("typeFilters").querySelector(`input[value="${id}"]`)).filter(Boolean);
            const allChecked = inputs.every(input => input.checked);
            button.textContent = allChecked ? "Tout" : "Aucun";
            button.setAttribute("aria-pressed", String(allChecked));
        });
        document.querySelectorAll("[data-construction-preset]").forEach(button => button.classList.toggle("is-active", button.dataset.constructionPreset === level));
        current = null; selected.clear(); byId("constructionTarget").textContent = "—"; byId("constructionFeedback").textContent = ""; renderNotes();
    }
    function bindChordGroupToggles() {
        document.querySelectorAll("[data-chord-group]").forEach(button => button.addEventListener("click", () => {
            const group = CHORD_GROUPS[Number(button.dataset.chordGroup)][1];
            const inputs = group.map(id => byId("typeFilters").querySelector(`input[value="${id}"]`)).filter(Boolean);
            const shouldCheck = !inputs.every(input => input.checked);
            inputs.forEach(input => { input.checked = shouldCheck; });
            button.textContent = shouldCheck ? "Tout" : "Aucun";
            button.setAttribute("aria-pressed", String(shouldCheck));
        }));
    }
    function spelledChordNotes(rootName, type) {
        const letters = ["C", "D", "E", "F", "G", "A", "B"];
        const naturals = [0, 2, 4, 5, 7, 9, 11];
        const letter = rootName[0], rootIndex = letters.indexOf(letter);
        const rootPitch = ROOTS.find(root => root.name === rootName).pitch;
        const intervals = CHORDS[type][1], degrees = CHORD_DEGREES[type] || intervals.map((_, index) => index);
        return intervals.map((interval, index) => {
            const target = (rootPitch + interval) % 12;
            const naturalPitch = naturals[(rootIndex + degrees[index]) % 7];
            let diff = ((target - naturalPitch + 18) % 12) - 6;
            if (diff > 2) diff -= 12;
            if (diff < -2) diff += 12;
            return `${letters[(rootIndex + degrees[index]) % 7]}${diff > 0 ? "♯".repeat(diff) : "♭".repeat(-diff)}`;
        });
    }
    function formatChord(rootName, symbol) {
        const root = rootName.replace(/([♯♭]+)/g, `<sup class="chord-accidental">$1</sup>`);
        const suffix = (symbol === "Majeur" ? "" : symbol)
            .replace(/^-(?=\d|Δ)/, `<span class="chord-minus">−</span>`)
            .replace(/^M(?=♭5)/, `<span class="chord-major">M</span>`)
            .replace(/Δ/g, `<span class="chord-delta">Δ</span>`)
            .replace(/ø/g, `<span class="chord-half-dim">ø</span>`)
            .replace(/([♯♭]+)/g, `<sup class="chord-accidental">$1</sup>`);
        return `${root}${suffix}`;
    }
    function formatScale(rootName, name) {
        const root = rootName.replace(/([♯♭]+)/g, `<sup class="chord-accidental">$1</sup>`);
        return `<span class="scale-root">${root}</span><span class="scale-name">${name}</span>`;
    }
    function checkedValues(id) { return [...document.querySelectorAll(`#${id} input:checked`)].map(input => input.value); }
    function selectedPitches() { return new Set([...selected].map(index => ROOTS[index].pitch)); }
    function resetAnswer() { selected = new Set(); byId("constructionFeedback").textContent = ""; renderNotes(); }
    function renderNotes() {
        const row = (accidental) => ROOTS.map((root, index) => root.accidental === accidental ? `<button type="button" data-root-index="${index}" class="${selected.has(index) ? "is-selected" : ""}" aria-pressed="${selected.has(index)}">${root.name}</button>` : "").join("");
        const optionalKinds = ["double-flat", "double-sharp"];
        const optionalRows = optionalKinds.map((accidental, index) => `<div class="construction-notes__row construction-notes__row--optional${index === 0 ? " is-first-optional" : ""}">${row(accidental)}</div>`).join("");
        byId("constructionNotes").innerHTML = `<div class="construction-notes__row">${row("flat")}</div><div class="construction-notes__row">${row("natural")}</div><div class="construction-notes__row">${row("sharp")}</div>${optionalRows}`;
        byId("constructionNotes").querySelectorAll("button").forEach(button => button.addEventListener("click", () => {
            const index = Number(button.dataset.rootIndex);
            if (selected.has(index)) selected.delete(index);
            else {
                const pitch = ROOTS[index].pitch;
                [...selected].filter(selectedIndex => ROOTS[selectedIndex].pitch === pitch).forEach(selectedIndex => selected.delete(selectedIndex));
                selected.add(index);
            }
            renderNotes();
        }));
    }
    function generate() {
        const dictionary = activeKind === "chord" ? CHORDS : SCALES;
        const allowedAccidentals = [...document.querySelectorAll(".construction-settings .construction-alterations input:checked")].map(input => input.value);
        const roots = [...document.querySelectorAll("#rootFilters input:checked")].filter(input => allowedAccidentals.includes(input.dataset.accidental)).map(input => ROOTS[Number(input.value)]);
        const types = checkedValues("typeFilters");
        if (!roots.length || !types.length) { byId("constructionFeedback").textContent = "Choisis au moins une fondamentale et un type."; return; }
        const root = roots[Math.floor(Math.random() * roots.length)], type = types[Math.floor(Math.random() * types.length)];
        current = { root: root.pitch, rootName: root.name, type, notes: new Set(dictionary[type][1].map(interval => (root.pitch + interval) % 12)) };
        byId("constructionTarget").innerHTML = activeKind === "chord" ? formatChord(root.name, dictionary[type][0]) : formatScale(root.name, dictionary[type][0]);
        resetAnswer();
    }
    function exportWorksheet() {
        const dictionary = activeKind === "chord" ? CHORDS : SCALES;
        const allowedAccidentals = [...document.querySelectorAll(".construction-settings .construction-alterations input:checked")].map(input => input.value);
        const roots = [...document.querySelectorAll("#rootFilters input:checked")].filter(input => allowedAccidentals.includes(input.dataset.accidental)).map(input => ROOTS[Number(input.value)]);
        const types = checkedValues("typeFilters");
        if (!roots.length || !types.length) { byId("constructionFeedback").textContent = "Choisis au moins une fondamentale et un type avant l’export."; return; }
        const possibilities = roots.flatMap(root => types.map(type => ({ root: root.name, symbol: dictionary[type][0] })));
        const shuffled = possibilities.slice().sort(() => Math.random() - .5);
        const exercises = shuffled.slice(0, 10).map(item => ({ ...item, label: activeKind === "chord" ? formatChord(item.root, item.symbol) : formatScale(item.root, item.symbol) }));
        if (exercises.length < 10) { byId("constructionFeedback").textContent = `Sélectionne davantage de fondamentales ou de types : ${possibilities.length} exercices uniques disponibles.`; return; }
        const kindLabel = activeKind === "chord" ? "accords" : "gammes";
        const exportNumber = Number(localStorage.getItem("norivConstructionExportNumber") || "0") + 1;
        localStorage.setItem("norivConstructionExportNumber", String(exportNumber));
        localStorage.setItem("norivConstructionWorksheet", JSON.stringify({ kind: activeKind === "chord" ? "Accords" : "Gammes", date: new Date().toLocaleDateString("fr-FR"), fileName: `Exercices ${kindLabel} #${exportNumber}`, exercises }));
        window.open("exercise-export.html", "_blank");
    }
    function setKind(kind) {
        activeKind = kind;
        document.querySelectorAll(".construction-tabs button").forEach(button => button.classList.toggle("is-active", button.dataset.kind === kind));
        const dictionary = kind === "chord" ? CHORDS : SCALES;
        byId("typeLegend").textContent = kind === "chord" ? "Types d’accords" : "Types de gammes";
        byId("typeFilters").innerHTML = kind === "chord" ? chordFilterChecks() : scaleFilterChecks();
        byId("typesAll").checked = true;
        if (kind === "chord") bindChordGroupToggles();
        applyPreset(document.querySelector("[data-construction-preset].is-active")?.dataset.constructionPreset || "beginner");
    }
    document.querySelectorAll(".construction-tabs button").forEach(button => button.addEventListener("click", () => setKind(button.dataset.kind)));
    document.querySelectorAll("[data-construction-preset]").forEach(button => button.addEventListener("click", () => applyPreset(button.dataset.constructionPreset)));
    bindChordGroupToggles();
    byId("rootsAll").addEventListener("click", () => document.querySelectorAll("#rootFilters input").forEach(input => { input.checked = true; }));
    document.querySelectorAll(".construction-settings .construction-alterations input").forEach(toggle => toggle.addEventListener("change", () => {
        document.querySelectorAll(`#rootFilters input[data-accidental="${toggle.value}"]`).forEach(input => { input.checked = toggle.checked; });
    }));
    byId("typesAll").addEventListener("change", event => {
        byId("typeFilters").querySelectorAll("input").forEach(input => { input.checked = event.target.checked; });
        document.querySelectorAll("[data-chord-group]").forEach(button => { button.textContent = event.target.checked ? "Tout" : "Aucun"; button.setAttribute("aria-pressed", String(event.target.checked)); });
    });
    byId("constructionGenerate").addEventListener("click", generate);
    byId("constructionExport").addEventListener("click", exportWorksheet);
    byId("constructionClear").addEventListener("click", resetAnswer);
    byId("constructionValidate").addEventListener("click", () => {
        if (!current) { byId("constructionFeedback").textContent = "Génère d’abord un exercice."; return; }
        const answer = selectedPitches();
        const correct = answer.size === current.notes.size && [...answer].every(note => current.notes.has(note));
        const expected = activeKind === "chord" ? spelledChordNotes(current.rootName, current.type).join(" · ") : [...current.notes].sort((a, b) => a - b).map(note => NOTE_NAMES[note]).join(" · ");
        byId("constructionFeedback").innerHTML = correct ? `<strong class="is-correct">✓ Correct</strong>` : `<strong class="is-wrong">Réessaie.</strong> <span>Réponse : ${expected}</span>`;
        if (correct) { window.clearTimeout(nextExerciseTimer); nextExerciseTimer = window.setTimeout(generate, 2000); }
    });
    applyPreset("beginner");
})();
