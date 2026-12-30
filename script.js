
/* =========================================
   WORDS IN PIECES
   INTERACTIVE DIGITAL LITERATURE
========================================= */

// 1. WORD FRAGMENTS

const fragments = [
    "Memories",
    "Silence",
    "Dreams",
    "Forever",
    "Loneliness",
    "Ocean",
    "Whispers",
    "Darkness",
    "Hope",
    "Fading",
    "Yesterday",
    "Tomorrow",
    "Fragments",
    "Eternity",
    "Broken",
    "Beautiful",
    "Distance",
    "Echoes",
    "Midnight",
    "Somewhere",
    "Forgotten",
    "Wandering",
    "Invisible",
    "Heartbeat",
    "Falling",
    "Light",
    "Lost",
    "Perhaps",
    "Beyond",
    "Unspoken"
];

let selectedFragments = [];


// 2. ELEMENTS

const fragmentContainer =
    document.getElementById("fragmentContainer");

const selectedWords =
    document.getElementById("selectedWords");

const counter =
    document.getElementById("counter");

const poemOutput =
    document.getElementById("poemOutput");

const poemTitle =
    document.getElementById("poemTitle");

const savedPoems =
    document.getElementById("savedPoems");


// 3. CREATE INTERACTIVE WORDS

function createFragments() {

    fragmentContainer.innerHTML = "";

    const shuffled = [...fragments]
        .sort(() => Math.random() - 0.5);

    shuffled.forEach((word, index) => {

        const button = document.createElement("button");

        button.className = "fragment";
        button.textContent = word;

        button.style.animationDelay =
            `${index * 0.04}s`;

        button.addEventListener("click", () => {

            toggleFragment(word, button);

        });

        fragmentContainer.appendChild(button);

    });

}


// 4. SELECT AND REMOVE WORDS

function toggleFragment(word, button) {

    if (selectedFragments.includes(word)) {

        selectedFragments =
            selectedFragments.filter(item => item !== word);

        button.classList.remove("selected");

    } else {

        if (selectedFragments.length >= 12) {

            alert("You can collect up to 12 fragments.");

            return;
        }

        selectedFragments.push(word);

        button.classList.add("selected");

        playClickSound();

    }

    updateWorkspace();

}


// 5. UPDATE CREATIVE WORKSPACE

function updateWorkspace() {

    selectedWords.innerHTML = "";

    counter.textContent = selectedFragments.length;

    if (selectedFragments.length === 0) {

        selectedWords.innerHTML =
            '<p class="empty-message">Your collected fragments will appear here...</p>';

        return;
    }

    selectedFragments.forEach((word, index) => {

        const item = document.createElement("div");

        item.className = "selected-word";
        item.textContent = word;
        item.draggable = true;

        // Dragging

        item.addEventListener("dragstart", () => {

            item.classList.add("dragging");

        });

        item.addEventListener("dragend", () => {

            item.classList.remove("dragging");

        });

        item.addEventListener("dragover", event => {

            event.preventDefault();

            item.classList.add("drag-over");

        });

        item.addEventListener("dragleave", () => {

            item.classList.remove("drag-over");

        });

        item.addEventListener("drop", event => {

            event.preventDefault();

            item.classList.remove("drag-over");

            const dragging =
                document.querySelector(".dragging");

            if (!dragging || dragging === item) return;

            const fromIndex =
                selectedFragments.indexOf(dragging.textContent);

            const toIndex = index;

            const moved =
                selectedFragments.splice(fromIndex, 1)[0];

            selectedFragments.splice(toIndex, 0, moved);

            updateWorkspace();

        });

        // Click to remove

        item.title = "Click to remove this word";

        item.addEventListener("click", () => {

            selectedFragments =
                selectedFragments.filter(w => w !== word);

            document.querySelectorAll(".fragment")
                .forEach(button => {

                    if (button.textContent === word) {

                        button.classList.remove("selected");

                    }

                });

            updateWorkspace();

        });

        selectedWords.appendChild(item);

    });

}


// 6. POEM GENERATOR

const openingLines = [
    "Somewhere between",
    "Beneath the weight of",
    "I found myself inside",
    "Beyond the silence of",
    "In the shadow of",
    "Perhaps we were always",
    "And somewhere, beyond",
    "Within the fragments of"
];

const endingLines = [
    "the things we never said.",
    "a world we could not name.",
    "the memories we left behind.",
    "a dream that refused to disappear.",
    "the beauty of being lost.",
    "the echoes of yesterday.",
    "a thousand unfinished stories.",
    "the words that remained."
];

const middleLines = [
    "Every broken piece remembers.",
    "Time whispers what words cannot.",
    "Even the darkness holds a little light.",
    "We are made of things we cannot explain.",
    "Nothing beautiful is ever entirely whole.",
    "The universe keeps our secrets.",
    "Somewhere, another story begins.",
    "Silence has its own language."
];

function generatePoem() {

    if (selectedFragments.length < 3) {

        alert("Please collect at least 3 words to create a poem.");

        return;
    }

    const words = [...selectedFragments];

    const shuffledMiddle = [...middleLines]
        .sort(() => Math.random() - 0.5);

    const opening = openingLines[
        Math.floor(Math.random() * openingLines.length)
    ];

    const ending = endingLines[
        Math.floor(Math.random() * endingLines.length)
    ];

    const title = words
        .slice(0, 2)
        .join(" & ");

    const poem = [
        opening + " " + words[0].toLowerCase() + ",",
        "where " + words[1].toLowerCase() +
            " becomes a memory,",
        shuffledMiddle[0],
        "I carry " + words[2].toLowerCase() +
            " through the night,",
        shuffledMiddle[1],
        ending
    ];

    if (words.length >= 4) {

        poem.splice(
            3,
            0,
            "Between " + words[2].toLowerCase() +
            " and " + words[3].toLowerCase() + ","
        );

    }

    poemTitle.textContent = title;

    poemOutput.textContent = poem.join("\n");

    playClickSound();

}


// 7. RANDOM POEM GENERATOR

function randomPoem() {

    const shuffled = [...fragments]
        .sort(() => Math.random() - 0.5);

    selectedFragments = shuffled.slice(0, 6);

    document.querySelectorAll(".fragment")
        .forEach(button => {

            button.classList.toggle(
                "selected",
                selectedFragments.includes(button.textContent)
            );

        });

    updateWorkspace();

    generatePoem();

}


// 8. CLEAR ALL WORDS

function clearSelection() {

    selectedFragments = [];

    document.querySelectorAll(".fragment")
        .forEach(button => {

            button.classList.remove("selected");

        });

    updateWorkspace();

    poemOutput.textContent =
        "Your poem will come to life here.";

    poemTitle.textContent = "Untitled Composition";

}


// 9. SAVE POEMS

function getSavedPoems() {

    try {

        return JSON.parse(
            localStorage.getItem("wordsInPiecesPoems")
        ) || [];

    } catch (error) {

        return [];

    }

}


function savePoem() {

    const poem = poemOutput.textContent;

    if (
        !poem ||
        poem === "Your poem will come to life here."
    ) {

        alert("Generate a poem before saving it.");

        return;
    }

    const title =
        poemTitle.textContent || "Untitled Composition";

    const collection = getSavedPoems();

    collection.unshift({

        title: title,

        text: poem,

        date: new Date().toLocaleDateString()

    });

    try {

        localStorage.setItem(
            "wordsInPiecesPoems",
            JSON.stringify(collection)
        );

        displaySavedPoems();

        alert("Your poem has been saved!");

    } catch (error) {

        alert("Your browser could not save this poem.");

    }

}


// 10. DISPLAY SAVED POEMS

function displaySavedPoems() {

    const collection = getSavedPoems();

    savedPoems.innerHTML = "";

    if (collection.length === 0) {

        savedPoems.innerHTML =
            '<p class="empty-message">Your saved poems will appear here.</p>';

        return;
    }

    collection.forEach((poem, index) => {

        const card = document.createElement("div");

        card.className = "saved-card";

        const title = document.createElement("h3");

        title.textContent = poem.title;

        const date = document.createElement("small");

        date.textContent = poem.date;

        date.style.color = "#aaa5b8";

        const text = document.createElement("p");

        text.textContent = poem.text;

        const deleteButton =
            document.createElement("button");

        deleteButton.textContent = "REMOVE POEM ×";

        deleteButton.addEventListener("click", () => {

            deletePoem(index);

        });

        card.appendChild(title);
        card.appendChild(date);
        card.appendChild(text);
        card.appendChild(deleteButton);

        savedPoems.appendChild(card);

    });

}


// 11. DELETE SAVED POEMS

function deletePoem(index) {

    const collection = getSavedPoems();

    collection.splice(index, 1);

    localStorage.setItem(
        "wordsInPiecesPoems",
        JSON.stringify(collection)
    );

    displaySavedPoems();

}


// 12. DOWNLOAD POEM

function downloadPoem() {

    const poem = poemOutput.textContent;

    if (
        !poem ||
        poem === "Your poem will come to life here."
    ) {

        alert("Create a poem before downloading.");

        return;
    }

    const title = poemTitle.textContent;

    const content =
        title + "\n\n" +
        poem + "\n\n" +
        "Created with Words in Pieces.";

    const file = new Blob(
        [content],
        { type: "text/plain" }
    );

    const link = document.createElement("a");

    link.href = URL.createObjectURL(file);

    link.download = "my-poem.txt";

    link.click();

    URL.revokeObjectURL(link.href);

}


// 13. INSPIRATIONAL QUOTES

const thoughts = [

    "Sometimes the most beautiful stories are written with broken pieces.",

    "A single word can carry an entire universe.",

    "We are unfinished poems written by time.",

    "Even silence has something to say.",

    "Every fragment holds a memory of something whole.",

    "Perhaps getting lost is another way of being found.",

    "Some feelings are too beautiful to fit inside words.",

    "The broken pieces are still part of the story."

];

function newInspiration() {

    const quote =
        thoughts[Math.floor(Math.random() * thoughts.length)];

    document.getElementById("inspirationText")
        .textContent = '"' + quote + '"';

    playClickSound();

}


// 14. BACKGROUND STARS

function createStars() {

    const stars = document.getElementById("stars");

    for (let i = 0; i < 100; i++) {

        const star = document.createElement("div");

        star.className = "star-particle";

        star.style.left =
            Math.random() * 100 + "%";

        star.style.top =
            Math.random() * 100 + "%";

        star.style.animationDelay =
            Math.random() * 5 + "s";

        star.style.opacity =
            Math.random();

        stars.appendChild(star);

    }

}


// 15. AMBIENT SOUND SYSTEM

let audioContext = null;

let soundEnabled = false;

let oscillators = [];

let masterGain = null;


function startAmbientSound() {

    if (soundEnabled) return;

    const AudioContextClass =
        window.AudioContext || window.webkitAudioContext;

    if (!AudioContextClass) {

        alert("Your browser does not support audio.");

        return;

    }

    audioContext = new AudioContextClass();

    if (audioContext.state === "suspended") {

        audioContext.resume();

    }

    masterGain = audioContext.createGain();

    masterGain.gain.value = 0.035;

    masterGain.connect(audioContext.destination);

    // Soft ambient notes

    const notes = [130.81, 164.81, 196.00, 261.63];

    notes.forEach((frequency, index) => {

        const oscillator = audioContext.createOscillator();

        const gain = audioContext.createGain();

        oscillator.type = "sine";

        oscillator.frequency.value = frequency;

        gain.gain.value = index === 0 ? 0.3 : 0.12;

        oscillator.connect(gain);

        gain.connect(masterGain);

        oscillator.start();

        oscillators.push(oscillator);

    });

    soundEnabled = true;

    document.getElementById("soundToggle")
        .textContent = "♫ Sound On";

}


function stopAmbientSound() {

    if (audioContext) {

        oscillators.forEach(oscillator => {

            try {

                oscillator.stop();

            } catch (error) {}

        });

        oscillators = [];

        audioContext.close();

        audioContext = null;

        masterGain = null;

    }

    soundEnabled = false;

    document.getElementById("soundToggle")
        .textContent = "♫ Sound Off";

}


function playClickSound() {

    if (!soundEnabled || !audioContext) return;

    const oscillator = audioContext.createOscillator();

    const gain = audioContext.createGain();

    oscillator.type = "sine";

    oscillator.frequency.setValueAtTime(
        520,
        audioContext.currentTime
    );

    oscillator.frequency.exponentialRampToValueAtTime(
        780,
        audioContext.currentTime + 0.12
    );

    gain.gain.setValueAtTime(
        0.08,
        audioContext.currentTime
    );

    gain.gain.exponentialRampToValueAtTime(
        0.001,
        audioContext.currentTime + 0.2
    );

    oscillator.connect(gain);

    gain.connect(audioContext.destination);

    oscillator.start();

    oscillator.stop(audioContext.currentTime + 0.2);

}


// 16. SOUND BUTTON

document.getElementById("soundToggle")
    .addEventListener("click", () => {

        if (soundEnabled) {

            stopAmbientSound();

        } else {

            startAmbientSound();

        }

    });


// 17. BUTTON EVENTS

document.getElementById("generateButton")
    .addEventListener("click", generatePoem);

document.getElementById("randomButton")
    .addEventListener("click", randomPoem);

document.getElementById("clearButton")
    .addEventListener("click", clearSelection);

document.getElementById("saveButton")
    .addEventListener("click", savePoem);

document.getElementById("downloadButton")
    .addEventListener("click", downloadPoem);

document.getElementById("inspirationButton")
    .addEventListener("click", newInspiration);


// 18. INITIALIZE PROJECT

createFragments();

createStars();

updateWorkspace();

displaySavedPoems();

console.log(
    "WORDS IN PIECES: Digital Literature Experience Loaded."
);
