// StarSign Keyboard - Main Application JavaScript
// Following project-rules.md steering rules - Vanilla ES6+ only

console.log('StarSign Keyboard app loaded');

// DOM Elements
const textInput = document.getElementById('text-input');
const signOutput = document.getElementById('sign-output');
const keyboard = document.getElementById('keyboard');
const themeToggle = document.getElementById('theme-toggle');
const suggestionBar = document.getElementById('suggestion-bar');
const copyBtn = document.getElementById('copy-btn');
const micBtn = document.getElementById('mic-btn');
const uploadBtn = document.getElementById('upload-btn');
const photoUpload = document.getElementById('photo-upload');
const uploadStatus = document.getElementById('upload-status');
const wordTimeline = document.getElementById('word-timeline');
const timelinePrev = document.getElementById('timeline-prev');
const timelinePlay = document.getElementById('timeline-play');
const timelineNext = document.getElementById('timeline-next');
const stickerOverlay = document.getElementById('sticker-overlay');
const stickerContainer = document.getElementById('sticker-container');
const stickerSvg = document.getElementById('sticker-svg');
const stickerText = document.getElementById('sticker-text');
const stickerClose = document.getElementById('sticker-close');

// Application State
const appState = {
    shiftActive: false,
    capsLock: false,
    currentLetter: 'A',
    textBuffer: '',
    isSpeaking: false,
    animationSpeed: 'normal',
    // Default set shown in the 5 quick-select slots (each with its own emoji)
    quickSlots: [
        { word: 'Hello', icon: '👋', category: 'Greeting' },
        { word: 'Thank you', icon: '🙏', category: 'Expression' },
        { word: 'Help', icon: '🆘', category: 'Verb' },
        { word: 'Yes', display: 'Yes/No', icon: '👍', subIcon: '👎', category: 'Response' },
        { word: 'I love you', icon: '❤️', category: 'Expression' }
    ],
    currentSuggestions: [],
    lastAction: null,
    sentenceHistory: [],
    
    // Word timeline state
    currentSentence: [],
    currentWordIndex: 0,
    isTimelinePlaying: false,
    timelineInterval: null,
    
    // Sticker state
    stickerQueue: [],
    isStickerShowing: false,
    
    // Emotional words that trigger full-screen sticker overlays
    // Keys are normalised (lowercase, no spaces/punctuation)
    emotionalWords: {
        'hello': { emoji: '👋', label: 'Hello!', tone: 'hello' },
        'hi': { emoji: '👋', label: 'Hi!', tone: 'hello' },
        'thankyou': { emoji: '🙏', label: 'Thank You!', tone: 'thankyou' },
        'thank': { emoji: '🙏', label: 'Thank You!', tone: 'thankyou' },
        'thanks': { emoji: '🙏', label: 'Thanks!', tone: 'thankyou' },
        'laugh': { emoji: '😂', label: 'Laugh!', tone: 'laugh' },
        'haha': { emoji: '😂', label: 'Haha!', tone: 'laugh' },
        'funny': { emoji: '😂', label: 'Funny!', tone: 'laugh' },
        'cry': { emoji: '😢', label: 'Cry', tone: 'sad' },
        'sad': { emoji: '😢', label: 'Sad', tone: 'sad' },
        'crying': { emoji: '😢', label: 'Crying', tone: 'sad' },
        'love': { emoji: '❤️', label: 'Love', tone: 'love' },
        'heart': { emoji: '❤️', label: 'Heart', tone: 'love' },
        'help': { emoji: '🆘', label: 'Help!', tone: 'help' },
        'emergency': { emoji: '🆘', label: 'Emergency!', tone: 'emergency' },
        'happy': { emoji: '😊', label: 'Happy', tone: 'happy' },
        'smile': { emoji: '😊', label: 'Smile', tone: 'happy' },
        'good': { emoji: '😊', label: 'Good', tone: 'happy' },
        'sorry': { emoji: '🥺', label: 'Sorry', tone: 'sorry' },
        'excuseme': { emoji: '🥺', label: 'Excuse me', tone: 'sorry' },
        'yes': { emoji: '👍', label: 'Yes', tone: 'yes' },
        'agree': { emoji: '👍', label: 'Agree', tone: 'yes' },
        'no': { emoji: '👎', label: 'No', tone: 'no' },
        'stop': { emoji: '👎', label: 'Stop', tone: 'no' },
        'sick': { emoji: '🏥', label: 'Sick', tone: 'health' },
        'pain': { emoji: '🏥', label: 'Pain', tone: 'health' },
        'hospital': { emoji: '🏥', label: 'Hospital', tone: 'health' },
        'water': { emoji: '💧', label: 'Water', tone: 'water' },
        'drink': { emoji: '💧', label: 'Drink', tone: 'water' },
        'food': { emoji: '🍽️', label: 'Food', tone: 'food' },
        'eat': { emoji: '🍽️', label: 'Eat', tone: 'food' },
        'tired': { emoji: '😴', label: 'Tired', tone: 'sleep' },
        'sleep': { emoji: '😴', label: 'Sleep', tone: 'sleep' }
    }
};

// QWERTY Keyboard Layout (3 rows)
const qwertyLayout = [
    ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
    ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
    ['Z', 'X', 'C', 'V', 'B', 'N', 'M']
];

// Number row (0-9)
const numberRow = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];

// Letter descriptions for ASL
const letterDescriptions = {
    'A': 'Fist with thumb alongside',
    'B': 'Flat hand, fingers together',
    'C': 'Curved hand like C',
    'D': 'Index finger pointing up',
    'E': 'Fist with fingers curled',
    'F': 'Index & thumb forming circle',
    'G': 'Index finger pointing side',
    'H': 'Index & middle fingers side',
    'I': 'Pinky finger extended',
    'J': 'Pinky tracing J',
    'K': 'Index & middle forming V',
    'L': 'Index & thumb forming L',
    'M': '3 fingers over thumb',
    'N': '2 fingers over thumb',
    'O': 'Fingers forming circle',
    'P': 'Index down, middle across',
    'Q': 'Index down, thumb extended',
    'R': 'Index & middle crossed',
    'S': 'Fist, thumb over fingers',
    'T': 'Fist, thumb between fingers',
    'U': 'Index & middle together',
    'V': 'Index & middle forming V',
    'W': 'Thumb, index, middle extended',
    'X': 'Index finger bent like hook',
    'Y': 'Thumb & pinky extended',
    'Z': 'Index finger tracing Z'
};

// Number descriptions for ASL
const numberDescriptions = {
    '0': 'Fist (like letter O)',
    '1': 'Index finger extended',
    '2': 'Index and middle fingers',
    '3': 'Index, middle, ring fingers',
    '4': 'Four fingers extended',
    '5': 'All five fingers extended',
    '6': 'Thumb and pinky extended',
    '7': 'Thumb touches middle finger',
    '8': 'Thumb touches ring finger',
    '9': 'Thumb touches pinky'
};

// Combined function to get description for letter or number
function getSignDescription(char) {
    if (/^[A-Z]$/.test(char)) {
        return letterDescriptions[char] || `American Sign Language for '${char}'`;
    } else if (/^[0-9]$/.test(char)) {
        return numberDescriptions[char] || `American Sign Language number '${char}'`;
    }
    return 'Sign';
}



// Initialize the app
function initApp() {
    console.log('Initializing StarSign Keyboard...');
    
    // Convert every ASL hand-sign image to a transparent PNG in the browser
    TransparentSigns.init();
    
    // Set up event listeners
    setupEventListeners();
    
    // Initialize keyboard with QWERTY layout
    initKeyboard();
    
    // Wire up the word timeline controls
    initTimelineControls();
    
    // Paint the 5 quick-select slots with their distinct emojis
    renderQuickSlots();
    
    // Wire up the full-screen sticker overlay
    initStickerOverlay();
    
    // Update status
    updateStatus();
    
    // Focus text input
    textInput.focus();
    
    console.log('App initialized successfully');
}

// Set up event listeners
function setupEventListeners() {
    // Text input events
    textInput.addEventListener('input', handleTextInput);
    textInput.addEventListener('keydown', handlePhysicalKeyDown);
    textInput.addEventListener('keyup', handlePhysicalKeyUp);
    
    // Control buttons
    document.querySelectorAll('.control-btn').forEach(btn => {
        btn.addEventListener('click', handleControlClick);
    });
    
    // Copy button
    if (copyBtn) {
        copyBtn.addEventListener('click', copyMessageToClipboard);
        copyBtn.addEventListener('mousedown', () => copyBtn.classList.add('key-pressed'));
        copyBtn.addEventListener('mouseup', () => copyBtn.classList.remove('key-pressed'));
        copyBtn.addEventListener('mouseleave', () => copyBtn.classList.remove('key-pressed'));
    }
    
    // Upload button
    if (uploadBtn && photoUpload) {
        uploadBtn.addEventListener('click', () => {
            // Trigger the hidden file input
            photoUpload.click();
        });
        
        photoUpload.addEventListener('change', handlePhotoUpload);
    }
    
    // Microphone button (voice-to-sign)
    if (micBtn) {
        micBtn.addEventListener('click', handleMicClick);
    }
    
    
    // Modifier keys
    document.querySelectorAll('.mod-key, .util-key').forEach(key => {
        key.addEventListener('click', handleModifierKey);
        key.addEventListener('mousedown', () => key.classList.add('key-pressed'));
        key.addEventListener('mouseup', () => key.classList.remove('key-pressed'));
        key.addEventListener('mouseleave', () => key.classList.remove('key-pressed'));
    });
    
    // Number shortcuts
    document.querySelectorAll('.number-key').forEach(key => {
        key.addEventListener('click', handleNumberShortcut);
        key.addEventListener('mousedown', () => key.classList.add('key-pressed'));
        key.addEventListener('mouseup', () => key.classList.remove('key-pressed'));
        key.addEventListener('mouseleave', () => key.classList.remove('key-pressed'));
    });
    
    // Theme toggle
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
    }
    
    // Global keyboard events for physical keyboard
    document.addEventListener('keydown', handleGlobalKeyDown);
    document.addEventListener('keyup', handleGlobalKeyUp);
}

// Initialize QWERTY keyboard with ASL signs
function initKeyboard() {
    console.log('Initializing QWERTY keyboard with ASL signs...');
    
    // keyboard element may be owned by js/keyboard.js in some builds
    if (!keyboard) {
        console.log('Keyboard element managed elsewhere - skipping render');
        return;
    }
    
    // Clear keyboard
    keyboard.innerHTML = '';
    
    // Create number row (1-9)
    const numberRowElement = document.createElement('div');
    numberRowElement.className = 'keyboard-row number-row';
    numberRowElement.setAttribute('data-row', 'numbers');
    
    numberRow.forEach(number => {
        const keyElement = createKeyElement(number);
        numberRowElement.appendChild(keyElement);
    });
    
    keyboard.appendChild(numberRowElement);
    
    // Create QWERTY rows
    qwertyLayout.forEach((row, rowIndex) => {
        const rowElement = document.createElement('div');
        rowElement.className = 'keyboard-row';
        rowElement.setAttribute('data-row', rowIndex);
        
        row.forEach(letter => {
            const keyElement = createKeyElement(letter);
            rowElement.appendChild(keyElement);
        });
        
        keyboard.appendChild(rowElement);
    });
    
    console.log('Keyboard initialized with', qwertyLayout.flat().length + numberRow.length, 'keys (including number row)');
}

// Create individual key element with ASL sign
function createKeyElement(letter) {
    const key = document.createElement('button');
    key.className = 'keyboard-key';
    key.setAttribute('data-letter', letter);
    key.setAttribute('data-keycode', `Key${letter}`);
    key.setAttribute('role', 'button');
    key.setAttribute('tabindex', '-1'); // Not tabbable, use text input
    key.setAttribute('aria-label', `ASL sign for ${letter}: ${getSignDescription(letter)}`);
    
    // Get image URL for this letter
    const imageUrl = getSignImageUrl(letter);
    
    // Key content with English letter and large ASL sign image (no circular wrapper)
    key.innerHTML = `
        <span class="key-letter">${letter}</span>
        <img src="${imageUrl}" 
             alt="ASL sign for ${letter}"
             class="key-sign-image"
             data-letter="${letter}"
             title="ASL sign for ${letter}"
             onerror="this.onerror=null; this.src='assets/a.png'; console.error('Failed to load sign image for ${letter}');" />
        <span class="key-description">${getSignDescription(letter)}</span>
    `;
    
    // Event listeners
    key.addEventListener('click', () => handleKeyClick(letter));
    key.addEventListener('mousedown', () => key.classList.add('key-pressed'));
    key.addEventListener('mouseup', () => key.classList.remove('key-pressed'));
    key.addEventListener('mouseleave', () => key.classList.remove('key-pressed'));
    key.addEventListener('touchstart', (e) => {
        e.preventDefault();
        key.classList.add('key-pressed');
        handleKeyClick(letter);
    });
    key.addEventListener('touchend', (e) => {
        e.preventDefault();
        key.classList.remove('key-pressed');
    });
    
    return key;
}

// Handle virtual key click
function handleKeyClick(letter) {
    console.log('Virtual key clicked:', letter);
    
    // Get actual letter (considering shift/caps)
    const actualLetter = getActualLetter(letter);
    
    // Insert the letter
    insertText(actualLetter);
    
    // Update current sign display
    updateCurrentSign(letter);
    
    // Visual feedback
    const keyElement = document.querySelector(`.keyboard-key[data-letter="${letter}"]`);
    if (keyElement) {
        keyElement.classList.add('key-pressed');
        setTimeout(() => keyElement.classList.remove('key-pressed'), 150);
    }
}

// Handle physical key down in text input
function handlePhysicalKeyDown(event) {
    // Allow default behavior for most keys
    const key = event.key.toUpperCase();
    
    // Highlight corresponding virtual key if it's a letter
    if (/^[A-Z]$/.test(key)) {
        const keyElement = document.querySelector(`.keyboard-key[data-letter="${key}"]`);
        if (keyElement) {
            keyElement.classList.add('key-pressed');
            updateCurrentSign(key);
        }
    }
    
    // Handle modifier keys
    if (event.key === 'Shift') {
        appState.shiftActive = true;
        updateShiftIndicator();
        updateKeyLabels();
    }
    
    if (event.key === 'CapsLock') {
        appState.capsLock = !appState.capsLock;
        updateCapsLockIndicator();
        updateKeyLabels();
    }
}

// Handle physical key up in text input
function handlePhysicalKeyUp(event) {
    const key = event.key.toUpperCase();
    
    // Remove highlight from virtual key
    if (/^[A-Z]$/.test(key)) {
        const keyElement = document.querySelector(`.keyboard-key[data-letter="${key}"]`);
        if (keyElement) {
            keyElement.classList.remove('key-pressed');
        }
    }
    
    // Handle modifier keys
    if (event.key === 'Shift') {
        appState.shiftActive = false;
        updateShiftIndicator();
        updateKeyLabels();
    }
}

// Handle global key events (for shortcuts)
function handleGlobalKeyDown(event) {
    // Number shortcuts (1-5)
    if (event.key >= '1' && event.key <= '5' && !event.ctrlKey && !event.altKey && !event.metaKey) {
        event.preventDefault();
        handleNumberShortcutByKey(event.key);
    }
    
    // Escape key clears text
    if (event.key === 'Escape') {
        event.preventDefault();
        clearText();
    }
    
    // Ctrl+Enter copies message to clipboard
    if (event.key === 'Enter' && (event.ctrlKey || event.metaKey)) {
        event.preventDefault();
        copyMessageToClipboard();
    }
    
    // Alt+Enter adds star (moved from Ctrl+Enter)
    if (event.key === 'Enter' && event.altKey) {
        event.preventDefault();
        addStar();
    }
}

function handleGlobalKeyUp(event) {
    // No special handling needed for key up
}

// Handle number shortcut by key press (keys 1-5)
function handleNumberShortcutByKey(number) {
    const index = parseInt(number, 10) - 1;
    const slot = appState.quickSlots[index];
    
    if (!slot) return;
    
    console.log('Number shortcut:', number, '->', slot.word);
    
    // Insert the word. insertText adds its own trailing space for plain words.
    const needsSpace = !/^[a-zA-Z]{2,}$/.test(slot.word);
    insertText(needsSpace ? slot.word + ' ' : slot.word);
    
    // Visual feedback
    const numberKey = document.querySelector(`.number-key[data-action="common-phrase-${number}"]`);
    if (numberKey) {
        numberKey.classList.add('key-pressed');
        setTimeout(() => numberKey.classList.remove('key-pressed'), 300);
    }
    
    // Show notification
    showNotification(`Added: "${slot.word}"`);
}

/* ============================================================
   Quick-select slots (the 5 buttons below the keyboard)
   Each slot shows a distinct emoji. While typing, the slots are
   filled with prefix matches from js/dictionary.js (the 100
   essential words), and keys 1-5 insert the selected word.
   ============================================================ */

// Fresh default set for the quick-select slots
function getDefaultQuickSlots() {
    return [
        { word: 'Hello', icon: '👋', category: 'Greeting' },
        { word: 'Thank you', icon: '🙏', category: 'Expression' },
        { word: 'Help', icon: '🆘', category: 'Verb' },
        { word: 'Yes', display: 'Yes/No', icon: '👍', subIcon: '👎', category: 'Response' },
        { word: 'I love you', icon: '❤️', category: 'Expression' }
    ];
}

// Get the word currently being typed (text after the last whitespace)
function getCurrentTypedWord(text) {
    const match = String(text || '').match(/([A-Za-z]*)$/);
    return match ? match[1] : '';
}

// Filter the dictionary by prefix (deduped, shortest-first)
function findDictionaryMatches(prefix) {
    if (!prefix) return [];
    
    const lower = prefix.toLowerCase();
    const all = (typeof getAllWords === 'function') ? getAllWords() : [];
    const seen = new Set();
    const matches = [];
    
    all.forEach(entry => {
        const word = (entry.word || '').toLowerCase();
        if (word && word.startsWith(lower) && !seen.has(word)) {
            seen.add(word);
            matches.push({
                word: entry.word,
                icon: entry.icon || '📝',
                category: entry.category || 'Word'
            });
        }
    });
    
    matches.sort((a, b) => a.word.length - b.word.length || a.word.localeCompare(b.word));
    return matches;
}

// Rebuild the 5 slots from the current input
function updateQuickSlotsFromInput(text) {
    const typed = getCurrentTypedWord(text);
    let slots;
    
    if (!typed) {
        // Nothing being typed - show the default phrases
        slots = getDefaultQuickSlots();
    } else {
        slots = findDictionaryMatches(typed).slice(0, 5);
        
        // Pad any empty slots with defaults so all 5 keys stay useful
        if (slots.length < 5) {
            const used = new Set(slots.map(s => s.word.toLowerCase()));
            getDefaultQuickSlots().forEach(fallback => {
                if (slots.length < 5 && !used.has(fallback.word.toLowerCase())) {
                    slots.push(fallback);
                    used.add(fallback.word.toLowerCase());
                }
            });
        }
    }
    
    appState.quickSlots = slots;
    renderQuickSlots();
}

// Paint the slots into the 5 quick-select buttons (distinct emoji + label)
function renderQuickSlots() {
    const slots = appState.quickSlots || [];
    
    document.querySelectorAll('.number-key').forEach((key, index) => {
        const slot = slots[index];
        if (!slot) return;
        
        const actionEl = key.querySelector('.number-action');
        if (actionEl) {
            actionEl.textContent = slot.display || slot.word;
        }

        const signEl = key.querySelector('.number-sign');
        if (signEl) {
            // Compact preset button: shortcut number + crisp emoji + word label only.
            // Any hand-sign image from assets/ is stripped so it never renders here.
            signEl.textContent = '';
            signEl.querySelectorAll('img').forEach(img => img.remove());

            const emoji = document.createElement('span');
            emoji.className = 'number-sign-emoji';
            emoji.setAttribute('aria-hidden', 'true');
            // Yes/No slot shows both thumbs so both answers are visible
            emoji.textContent = slot.subIcon
                ? `${slot.icon}${slot.subIcon}`
                : (slot.icon || '📝');
            signEl.appendChild(emoji);
        }
        
        const labelEl = key.querySelector('.number-label');
        if (labelEl) {
            labelEl.textContent = slot.label || String(index + 1);
        }
        
        
        key.setAttribute('data-word', slot.word);
        key.setAttribute('aria-label', `Quick phrase ${index + 1}: ${slot.display || slot.word}`);
        key.setAttribute('title', `Press ${index + 1} to insert "${slot.word}"`);
    });
}

// Copy message to clipboard
function copyMessageToClipboard() {
    const text = textInput.value.trim();
    
    if (!text) {
        showNotification('No message to copy. Please type something first.');
        return;
    }
    
    // Use the Clipboard API
    navigator.clipboard.writeText(text)
        .then(() => {
            // Visual feedback
            if (copyBtn) {
                copyBtn.innerHTML = '<span class="control-icon">✅</span> Copied!';
                copyBtn.style.background = 'linear-gradient(135deg, rgba(0, 200, 0, 0.3) 0%, rgba(0, 150, 0, 0.25) 100%)';
                copyBtn.style.borderColor = 'rgba(0, 200, 0, 0.4)';
                
                setTimeout(() => {
                    copyBtn.innerHTML = '<span class="control-icon">📋</span> Copy Message<span class="shortcut-hint">Ctrl+Enter</span>';
                    copyBtn.style.background = '';
                    copyBtn.style.borderColor = '';
                }, 2000);
            }
            
            showNotification('Message copied to clipboard!');
            console.log('Message copied to clipboard:', text);
        })
        .catch(err => {
            console.error('Failed to copy message:', err);
            
            // Fallback for older browsers
            try {
                textInput.select();
                document.execCommand('copy');
                
                if (copyBtn) {
                    copyBtn.innerHTML = '<span class="control-icon">✅</span> Copied!';
                    copyBtn.style.background = 'linear-gradient(135deg, rgba(0, 200, 0, 0.3) 0%, rgba(0, 150, 0, 0.25) 100%)';
                    copyBtn.style.borderColor = 'rgba(0, 200, 0, 0.4)';
                    
                    setTimeout(() => {
                        copyBtn.innerHTML = '<span class="control-icon">📋</span> Copy Message<span class="shortcut-hint">Ctrl+Enter</span>';
                        copyBtn.style.background = '';
                        copyBtn.style.borderColor = '';
                    }, 2000);
                }
                
                showNotification('Message copied to clipboard (fallback method)');
            } catch (fallbackErr) {
                console.error('Fallback copy also failed:', fallbackErr);
                showNotification('Failed to copy message. Please try manually selecting and copying.');
            }
        });
}

// Handle photo upload for text extraction
function handlePhotoUpload(event) {
    const file = event.target.files[0];
    if (!file) return;
    
    // Reset file input
    event.target.value = '';
    
    // Check if file is an image
    if (!file.type.startsWith('image/')) {
        showNotification('Please upload an image file (JPEG, PNG, etc.)');
        return;
    }
    
    // Check file size (limit to 5MB)
    if (file.size > 5 * 1024 * 1024) {
        showNotification('Image file too large. Please use an image under 5MB.');
        return;
    }
    
    console.log('Processing image for text extraction:', file.name, file.type, file.size);
    
    // Show upload status
    showUploadStatus('Processing image...', 'uploading');
    
    // Create a FileReader to read the image
    const reader = new FileReader();
    
    reader.onload = function(e) {
        const imageDataUrl = e.target.result;
        
        // Check if Tesseract.js is available
        if (typeof Tesseract === 'undefined') {
            showUploadStatus('Tesseract.js not loaded. Please check your internet connection.', 'error');
            showNotification('OCR library not available. Please check internet connection.');
            return;
        }
        
        // Use Tesseract.js to extract text
        extractTextFromImage(imageDataUrl);
    };
    
    reader.onerror = function() {
        showUploadStatus('Failed to read image file.', 'error');
        showNotification('Error reading image file.');
    };
    
    reader.readAsDataURL(file);
}

// Show upload status
function showUploadStatus(message, status = 'uploading') {
    if (!uploadStatus) return;
    
    uploadStatus.style.display = 'block';
    uploadStatus.className = `upload-status ${status}`;
    
    const progressIcon = uploadStatus.querySelector('.progress-icon');
    const progressText = uploadStatus.querySelector('.progress-text');
    const progressFill = uploadStatus.querySelector('.progress-fill');
    
    if (progressIcon) {
        progressIcon.textContent = status === 'success' ? '✅' : 
                                  status === 'error' ? '❌' : '⏳';
    }
    
    if (progressText) {
        progressText.textContent = message;
    }
    
    if (progressFill) {
        progressFill.style.width = status === 'success' ? '100%' : 
                                  status === 'error' ? '100%' : '60%';
    }
    
    // Auto-hide success messages after 5 seconds
    if (status === 'success') {
        setTimeout(() => {
            uploadStatus.style.display = 'none';
        }, 5000);
    }
    
    // Auto-hide error messages after 8 seconds
    if (status === 'error') {
        setTimeout(() => {
            uploadStatus.style.display = 'none';
        }, 8000);
    }
}

// Hide upload status
function hideUploadStatus() {
    if (uploadStatus) {
        uploadStatus.style.display = 'none';
    }
}

// Extract text from image using Tesseract.js
function extractTextFromImage(imageDataUrl) {
    console.log('Starting text extraction with Tesseract.js');
    
    // Update status
    showUploadStatus('Extracting text from image...', 'uploading');
    
    // Configure Tesseract
    Tesseract.recognize(
        imageDataUrl,
        'eng', // English language
        {
            logger: (progress) => {
                // Update progress
                const progressFill = uploadStatus.querySelector('.progress-fill');
                if (progressFill && progress.progress) {
                    const progressPercent = Math.min(60 + (progress.progress * 40), 99); // 60-99%
                    progressFill.style.width = `${progressPercent}%`;
                    
                    if (progress.status) {
                        showUploadStatus(`Extracting text: ${progress.status}...`, 'uploading');
                    }
                }
                
                console.log('Tesseract progress:', progress);
            }
        }
    ).then(({ data: { text } }) => {
        console.log('Text extraction complete:', text);
        
        // Clean up the extracted text
        const cleanedText = cleanExtractedText(text);
        
        // Update status to success
        showUploadStatus('Text extracted successfully!', 'success');
        
        // Insert the extracted text into the textarea
        if (cleanedText.trim()) {
            // Append to existing text with a space if there's already text
            const currentText = textInput.value.trim();
            const separator = currentText ? ' ' : '';
            textInput.value = currentText + separator + cleanedText;
            
            // Trigger input event
            const inputEvent = new Event('input', { bubbles: true });
            textInput.dispatchEvent(inputEvent);
            
            // Focus the textarea
            textInput.focus();
            
            // Move cursor to end
            textInput.selectionStart = textInput.selectionEnd = textInput.value.length;
            
            showNotification(`Extracted ${cleanedText.split(/\s+/).length} words from image`);
        } else {
            showUploadStatus('No text found in image.', 'error');
            showNotification('No readable text found in the image.');
        }
    }).catch(error => {
        console.error('Tesseract.js error:', error);
        showUploadStatus('Text extraction failed.', 'error');
        showNotification('Failed to extract text from image. Please try another image.');
    });
}

// Clean extracted text
function cleanExtractedText(text) {
    if (!text) return '';
    
    // Remove extra whitespace, normalize line breaks
    let cleaned = text
        .replace(/\r\n/g, ' ')      // Replace Windows line breaks with space
        .replace(/\n/g, ' ')        // Replace Unix line breaks with space
        .replace(/\t/g, ' ')        // Replace tabs with space
        .replace(/\s+/g, ' ')       // Collapse multiple spaces
        .trim();                    // Trim leading/trailing spaces
    
    // Capitalize first letter of sentences
    cleaned = cleaned.replace(/(^\w|\.\s+\w)/g, match => match.toUpperCase());
    
    // Remove common OCR artifacts
    cleaned = cleaned
        .replace(/[|]/g, 'I')       // Common OCR mistake: | -> I
        .replace(/[0]/g, 'O')       // Common OCR mistake: 0 -> O (context-dependent)
        .replace(/[1]/g, 'I')       // Common OCR mistake: 1 -> I
        .replace(/[5]/g, 'S')       // Common OCR mistake: 5 -> S
        ;
    
    return cleaned;
}

// Handle number shortcut click
function handleNumberShortcut(event) {
    const key = event.currentTarget;
    const action = key.getAttribute('data-action');
    const number = action.split('-')[2]; // Extract number from "common-phrase-1"
    
    handleNumberShortcutByKey(number);
}

// Get actual letter considering shift/caps
function getActualLetter(letter) {
    if (appState.shiftActive || appState.capsLock) {
        return letter;
    } else {
        return letter.toLowerCase();
    }
}

// Insert text into textarea with smart spacing for sentence building
function insertText(text) {
    const start = textInput.selectionStart;
    const end = textInput.selectionEnd;
    const currentValue = textInput.value;
    const beforeCursor = currentValue.substring(0, start);
    const afterCursor = currentValue.substring(end);
    
    // Check if we need to add a space before the new text
    let textToInsert = text;
    if (start > 0) {
        const charBefore = currentValue.charAt(start - 1);
        // Add space if the character before cursor is not whitespace and not opening punctuation
        if (!/\s/.test(charBefore) && !/[([{""]/.test(charBefore)) {
            textToInsert = ' ' + text;
        }
    }
    
    // Check if we need to add a space after the new text (for single characters/words)
    if (/^[a-zA-Z0-9]$/.test(text) || /^[a-zA-Z]{2,}$/.test(text)) {
        // For single letters or words, add a space after
        textToInsert += ' ';
    }
    
    // Insert text at cursor position
    textInput.value = beforeCursor + textToInsert + afterCursor;
    
    // Move cursor to after inserted text
    const newCursorPos = start + textToInsert.length;
    textInput.selectionStart = textInput.selectionEnd = newCursorPos;
    
    // Trigger input event
    const inputEvent = new Event('input', { bubbles: true });
    textInput.dispatchEvent(inputEvent);
    
    // Focus the textarea
    textInput.focus();
    
    // Update word suggestions
    updateWordSuggestions(textInput.value);
}

// Add star symbol (for Enter key)
function addStar() {
    insertText('⭐ ');
    showNotification('Added star: ⭐');
}

// Handle text input
function handleTextInput(event) {
    const text = event.target.value;
    appState.textBuffer = text;
    
    // Update sign output placeholder
    if (text.trim()) {
        updateSignOutput(text);
    } else {
        resetSignOutput();
    }
    
    // Update word suggestions based on current input
    updateWordSuggestions(text);
    
    // Filter the 5 quick-select slots against the dictionary
    updateQuickSlotsFromInput(text);
}

// Update sign language output display
function updateSignOutput(text) {
    const words = text.split(' ');
    const lastWord = words[words.length - 1];
    
    // Show current word being signed
    const placeholder = signOutput.querySelector('.sign-placeholder');
    if (placeholder) {
        placeholder.innerHTML = `
            <div class="placeholder-icon">👐</div>
            <p class="placeholder-text">Signing: "${lastWord}"</p>
            <p class="placeholder-hint">${words.length} words total</p>
        `;
    }
}

// Reset sign output to placeholder
function resetSignOutput() {
    const placeholder = signOutput.querySelector('.sign-placeholder');
    if (placeholder) {
        placeholder.innerHTML = `
            <div class="placeholder-icon">⭐</div>
            <p class="placeholder-text">Your text will appear here as sign language visuals</p>
            <p class="placeholder-hint">Type above or use the keyboard below</p>
        `;
    }
}

// Handle control button clicks
function handleControlClick(event) {
    const button = event.currentTarget;
    const action = button.classList[1].replace('-btn', '');
    
    console.log('Control button clicked:', action);
    
    switch(action) {
        case 'clear':
            clearText();
            break;
        case 'speak':
            speakText(textInput.value);
            break;
        case 'translate':
            translateToSign(textInput.value);
            break;
        case 'repeat':
            repeatSignAnimation();
            break;
        case 'slow':
            toggleAnimationSpeed();
            break;
        case 'share':
            shareTranslation();
            break;
        case 'upload':
            // Upload button handled separately via file input trigger
            break;
        case 'copy':
            copyMessageToClipboard();
            break;
    }
    
    // Visual feedback
    button.style.transform = 'scale(0.95)';
    setTimeout(() => {
        button.style.transform = '';
    }, 150);
}

// Handle modifier key clicks
function handleModifierKey(event) {
    const key = event.currentTarget;
    const keyType = key.classList[1].replace('-key', '');
    
    console.log('Modifier key clicked:', keyType);
    
    switch(keyType) {
        case 'shift':
            toggleShift();
            break;
        case 'space':
            insertText(' ');
            break;
        case 'enter':
            addStar(); // Enter adds star
            break;
        case 'backspace':
            backspace();
            break;
        case 'clear':
            clearText();
            break;
    }
    
    // Visual feedback
    key.classList.add('key-pressed');
    setTimeout(() => key.classList.remove('key-pressed'), 150);
}

// Toggle shift state
function toggleShift() {
    appState.shiftActive = !appState.shiftActive;
    updateShiftIndicator();
    updateKeyLabels();
}

// Update shift indicator
function updateShiftIndicator() {
    const shiftKey = document.querySelector('.shift-key');
    if (!shiftKey) return;
    
    if (appState.shiftActive) {
        shiftKey.classList.add('active');
        shiftKey.setAttribute('aria-pressed', 'true');
    } else {
        shiftKey.classList.remove('active');
        shiftKey.setAttribute('aria-pressed', 'false');
    }
}

// Update caps lock indicator
function updateCapsLockIndicator() {
    console.log('Caps Lock:', appState.capsLock ? 'ON' : 'OFF');
    // Could add visual indicator here
}

// Update key labels based on shift/caps state
function updateKeyLabels() {
    document.querySelectorAll('.keyboard-key').forEach(key => {
        const letter = key.getAttribute('data-letter');
        const keyLetter = key.querySelector('.key-letter');
        
        if (keyLetter) {
            keyLetter.textContent = getActualLetter(letter);
        }
    });
}

// Update current sign display with image preview
function updateCurrentSign(char) {
    const signLetter = document.getElementById('sign-preview-letter');
    const signDescription = document.getElementById('sign-preview-description');
    const signPreviewImage = document.getElementById('sign-preview-image');
    const signPlaceholder = document.getElementById('sign-preview-placeholder');
    
    // Get image URL for this character
    const imageUrl = getSignImageUrl(char);
    
    if (signLetter) {
        signLetter.textContent = char;
    }
    
    if (signDescription) {
        const description = getSignDescription(char);
        signDescription.textContent = description;
    }
    
    if (signPreviewImage) {
        // Remove loaded class first
        signPreviewImage.classList.remove('loaded');
        if (signPlaceholder) {
            signPlaceholder.style.opacity = '';
        }
        
        // Create a new image to preload
        const img = new Image();
        img.onload = () => {
            // Update the actual image source
            signPreviewImage.src = imageUrl;
            signPreviewImage.alt = `ASL sign for ${char}`;
            signPreviewImage.classList.add('loaded');
            
            // Hide placeholder when image loads
            if (signPlaceholder) {
                signPlaceholder.style.opacity = '0';
            }
        };
        img.onerror = () => {
            // Fallback to default image
            signPreviewImage.src = 'assets/a.png';
            signPreviewImage.alt = `ASL sign for ${char} (fallback)`;
            signPreviewImage.classList.add('loaded');
            console.error(`Failed to load sign image for ${char}`);
            
            // Hide placeholder even on error
            if (signPlaceholder) {
                signPlaceholder.style.opacity = '0';
            }
        };
        img.src = imageUrl;
    }
    
    appState.currentLetter = char;
}

// Backspace functionality
function backspace() {
    const start = textInput.selectionStart;
    const end = textInput.selectionEnd;
    
    if (start === end && start > 0) {
        // Delete character before cursor
        textInput.value = textInput.value.substring(0, start - 1) + 
                         textInput.value.substring(end);
        textInput.selectionStart = textInput.selectionEnd = start - 1;
    } else if (start !== end) {
        // Delete selected text
        textInput.value = textInput.value.substring(0, start) + 
                         textInput.value.substring(end);
        textInput.selectionStart = textInput.selectionEnd = start;
    }
    
    // Trigger input event
    const inputEvent = new Event('input', { bubbles: true });
    textInput.dispatchEvent(inputEvent);
    
    textInput.focus();
    
    // Visual feedback
    const backspaceKey = document.querySelector('.backspace-key');
    if (backspaceKey) {
        backspaceKey.classList.add('key-pressed');
        setTimeout(() => backspaceKey.classList.remove('key-pressed'), 150);
    }
}

// Clear all text
function clearText() {
    textInput.value = '';
    textInput.focus();
    
    // Trigger input event
    const inputEvent = new Event('input', { bubbles: true });
    textInput.dispatchEvent(inputEvent);
    
    resetSignOutput();
    
    // Visual feedback
    const clearKey = document.querySelector('.clear-key');
    if (clearKey) {
        clearKey.classList.add('key-pressed');
        setTimeout(() => clearKey.classList.remove('key-pressed'), 150);
    }
    
    showNotification('Text cleared');
}

// Speak text using Web Speech API
function speakText(text) {
    if (!text.trim()) {
        showNotification('Please enter some text to speak');
        return;
    }
    
    if ('speechSynthesis' in window) {
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'en-US';
        utterance.rate = 1;
        utterance.pitch = 1;
        utterance.volume = 1;
        
        // Visual feedback
        const speakBtn = document.querySelector('.speak-btn');
        if (speakBtn) {
            speakBtn.classList.add('speaking');
            speakBtn.innerHTML = '<span class="control-icon">🔊</span> Speaking...';
            
            utterance.onend = () => {
                speakBtn.classList.remove('speaking');
                speakBtn.innerHTML = '<span class="control-icon">🔊</span> Read Aloud';
                showNotification('Finished speaking');
            };
            
            utterance.onerror = () => {
                speakBtn.classList.remove('speaking');
                speakBtn.innerHTML = '<span class="control-icon">🔊</span> Read Aloud';
                showNotification('Speech error occurred');
            };
        }
        
        speechSynthesis.speak(utterance);
        showNotification('Speaking text...');
    } else {
        showNotification('Speech synthesis not supported in this browser');
    }
}

// Translate text to sign language - immediately shows every word of the sentence
function translateToSign(text) {
    if (!text.trim()) {
        showNotification('Please enter some text to translate');
        return;
    }
    
    console.log('Translating to sign language:', text);
    
    // Show a brief loading state on the button
    const translateBtn = document.querySelector('.translate-btn');
    if (translateBtn) {
        translateBtn.innerHTML = '<span class="control-icon">⏳</span> Processing...';
        setTimeout(() => {
            translateBtn.innerHTML = '<span class="control-icon">✨</span> Show Signs';
        }, 400);
    }
    
    // Clear the old view and render the full sequence right away
    buildSignSequence(text);
    showNotification('Translation complete');
}

/* ============================================================
   Voice-to-Sign (Web Speech API)
   The 🎤 button listens to spoken English with the free,
   built-in SpeechRecognition engine, writes the words into the
   Message Builder in real time, and re-runs "Show Signs" so the
   signs, stickers and gold ⭐ separators appear as you speak.
   ============================================================ */

// Shared recognition instance and state
let voiceRecognition = null;
let voiceIsListening = false;
let voiceBaseText = '';
let voiceTranslateTimer = null;

// Get the browser's SpeechRecognition constructor (if any)
function getSpeechRecognitionConstructor() {
    return window.SpeechRecognition || window.webkitSpeechRecognition || null;
}

// Handle the mic button click: start listening, or stop if already active
function handleMicClick() {
    const SpeechRecognition = getSpeechRecognitionConstructor();
    
    if (!SpeechRecognition) {
        alert('Voice input is not supported in this browser.\n\n' +
              'Please use Google Chrome, Microsoft Edge, or another browser that ' +
              'supports the Web Speech API, or type your message instead.');
        showNotification('Voice input not supported in this browser.');
        return;
    }
    
    if (voiceIsListening) {
        stopVoiceRecognition();
        return;
    }
    
    startVoiceRecognition(SpeechRecognition);
}

// Create the recognizer and begin a listening session
function startVoiceRecognition(SpeechRecognition) {
    // Remember what is already in the box so we only append new speech
    voiceBaseText = textInput.value.trim();
    
    voiceRecognition = new SpeechRecognition();
    voiceRecognition.lang = 'en-US';
    voiceRecognition.continuous = true;
    voiceRecognition.interimResults = true;
    voiceRecognition.maxAlternatives = 1;
    
    voiceRecognition.onstart = () => {
        voiceIsListening = true;
        setMicListening(true);
        showNotification('Listening... speak now');
    };
    
    voiceRecognition.onresult = (event) => {
        // Build the transcript from interim + final results
        let finalText = '';
        let interimText = '';
        
        for (let i = event.resultIndex; i < event.results.length; i++) {
            const transcript = event.results[i][0].transcript;
            if (event.results[i].isFinal) {
                finalText += transcript;
            } else {
                interimText += transcript;
            }
        }
        
        // Live text in the Message Builder (final words kept, interim shown)
        const spoken = (finalText || interimText).trim();
        if (spoken) {
            const prefix = voiceBaseText ? voiceBaseText + ' ' : '';
            textInput.value = prefix + spoken;
            textInput.selectionStart = textInput.selectionEnd = textInput.value.length;
            
            // Let the suggestions / quick slots react to the new text
            handleTextInput({ target: textInput });
            
            // Debounced live translation while the user is speaking
            scheduleVoiceTranslation();
        }
    };
    
    voiceRecognition.onerror = (event) => {
        console.error('Speech recognition error:', event.error);
        
        const messages = {
            'not-allowed': 'Microphone access was blocked. Please allow the microphone and try again.',
            'service-not-allowed': 'Speech service is not allowed. Please allow the microphone and try again.',
            'audio-capture': 'No microphone was found. Please connect a microphone and try again.',
            'no-speech': 'No speech was detected. Please try again.',
            'network': 'Speech recognition needs an internet connection. Please check your network.'
        };
        
        showNotification(messages[event.error] || 'Speech recognition error. Please try again.');
        stopVoiceRecognition();
    };
    
    voiceRecognition.onend = () => {
        // Final translation once the session finishes
        if (voiceIsListening) {
            flushVoiceTranslation();
        }
        voiceIsListening = false;
        setMicListening(false);
    };
    
    try {
        voiceRecognition.start();
    } catch (error) {
        console.error('Failed to start speech recognition:', error);
        showNotification('Could not start voice input. Please try again.');
        setMicListening(false);
    }
}

// Stop an active listening session
function stopVoiceRecognition() {
    if (voiceRecognition && voiceIsListening) {
        try {
            voiceRecognition.stop();
        } catch (error) {
            console.error('Failed to stop speech recognition:', error);
        }
    }
    voiceIsListening = false;
    setMicListening(false);
}

// Toggle the glowing "Listening..." state on the mic button
function setMicListening(isListening) {
    if (!micBtn) return;
    
    micBtn.classList.toggle('listening', isListening);
    micBtn.setAttribute('aria-pressed', isListening ? 'true' : 'false');
    micBtn.innerHTML = isListening
        ? '<span class="control-icon mic-icon">🎤</span> Listening...'
        : '<span class="control-icon mic-icon">🎤</span> Voice to Sign';
}

// Debounce live translation so the signs follow the speech smoothly
function scheduleVoiceTranslation() {
    clearTimeout(voiceTranslateTimer);
    voiceTranslateTimer = setTimeout(() => {
        flushVoiceTranslation();
    }, 350);
}

// Run "Show Signs" on the current Message Builder text
function flushVoiceTranslation() {
    clearTimeout(voiceTranslateTimer);
    voiceTranslateTimer = null;
    
    const text = textInput.value.trim();
    if (text) {
        translateToSign(text);
    }
}

// Build the complete word-by-word sign sequence (unknown words are spelled out)
function buildSignSequence(text) {
    // Immediately clear whatever was previously displayed (old single-sign view included)
    appState.currentSentence = [];
    appState.currentWordIndex = 0;
    stopTimelinePlayback();
    if (wordTimeline) {
        wordTimeline.innerHTML = '';
    }
    
    const words = text.trim().split(/\s+/).filter(Boolean);
    
    if (words.length === 0) {
        resetSignOutput();
        return;
    }
    
    // Header describing the full sentence
    const header = document.createElement('div');
    header.className = 'sign-sequence-header';
    header.innerHTML = `
        <h3 class="sign-sequence-title">Sign Language Sequence</h3>
        <p class="sign-sequence-subtitle">${words.length} word${words.length > 1 ? 's' : ''}: "${text.trim().substring(0, 60)}${text.trim().length > 60 ? '...' : ''}"</p>
    `;
    wordTimeline.appendChild(header);
    
    // Row holding all words side-by-side in sequence
    const sequenceRow = document.createElement('div');
    sequenceRow.className = 'sign-sequence';
    
    words.forEach((rawWord, index) => {
        // Compact glowing gold star between EVERY word (not before the first word)
        if (index > 0) {
            const star = document.createElement('span');
            star.className = 'star-separator';
            star.setAttribute('aria-hidden', 'true');
            star.textContent = '⭐';
            sequenceRow.appendChild(star);
        }
        
        const wordData = analyseWord(rawWord);
        wordData.wordIndex = index;
        sequenceRow.appendChild(createWordItem(wordData));
        appState.currentSentence.push(wordData);
    });
    
    wordTimeline.appendChild(sequenceRow);
    
    // Highlight the first word so the timeline controls have a starting point
    highlightWordIndex(0);
    
    // Pop the first emotional sticker that appears in the sentence
    const emotional = appState.currentSentence.find(w => getStickerConfig(w.text));
    if (emotional) {
        triggerEmotionalSticker(emotional.text);
    }
}

// Clean a typed word and match it against the dictionary
function analyseWord(rawWord) {
    const clean = rawWord.replace(/[^A-Za-z0-9]/g, '');
    const cleanLower = clean.toLowerCase();
    
    if (!clean) {
        return { word: rawWord, text: clean, matched: false, letters: [], icon: '✳️', category: '' };
    }
    
    // Look the word up in js/dictionary.js
    let entry = null;
    if (typeof getAllWords === 'function') {
        entry = getAllWords().find(w => w.word.toLowerCase() === cleanLower);
    }
    
    // Common emotion/sign words that may not live in the dictionary file
    if (!entry) {
        const extras = {
            'thank': { icon: '🙏', category: 'Verb' },
            'thanks': { icon: '🙏', category: 'Expression' },
            'thankyou': { icon: '🙏', category: 'Expression' },
            'okay': { icon: '👌', category: 'Response' }
        };
        if (extras[cleanLower]) {
            entry = { word: cleanLower, ...extras[cleanLower] };
        }
    }
    
    return {
        word: clean,               // original text for labels
        text: cleanLower,          // normalised for matching
        matched: Boolean(entry),
        icon: entry ? entry.icon : '🔤',
        category: entry ? entry.category : 'Spelled out',
        // Unknown words are spelled letter-by-letter using assets/[a-z].png
        letters: entry ? [] : cleanLower.split('')
    };
}

// Create one horizontal word pill:  Word ( [signs] )
function createWordItem(wordData) {
    const item = document.createElement('div');
    item.className = 'word-item' + (wordData.matched ? ' word-matched' : ' word-spelled');
    item.setAttribute('data-word-index', wordData.wordIndex);
    item.setAttribute('role', 'listitem');
    item.setAttribute('aria-label', wordData.matched
        ? `Sign for ${wordData.word}`
        : `Spelled out: ${wordData.word}`);
    
    // Outer pill
    const pill = document.createElement('div');
    pill.className = 'word-pill';
    
    // 1) Readable word text on the left
    const label = document.createElement('span');
    label.className = 'word-text';
    label.textContent = wordData.word;
    pill.appendChild(label);
    
    // 2) Opening parenthesis
    const openParen = document.createElement('span');
    openParen.className = 'word-paren';
    openParen.textContent = '(';
    openParen.setAttribute('aria-hidden', 'true');
    pill.appendChild(openParen);
    
    // 3) Horizontal row of sign images / dictionary icon
    const signs = document.createElement('span');
    signs.className = 'word-signs';
    
    if (wordData.matched) {
        // Dictionary word: show its sign icon at 36x36
        const iconEl = document.createElement('span');
        iconEl.className = 'word-sign-icon';
        iconEl.textContent = wordData.icon;
        iconEl.setAttribute('aria-hidden', 'true');
        signs.appendChild(iconEl);
    } else {
        // Unknown word: spell it with assets/[a-z0-9].png, 36x36 each
        wordData.letters.forEach(letter => {
            const img = document.createElement('img');
            img.className = 'letter-image';
            img.src = `assets/${letter}.png`;
            img.alt = `ASL letter ${letter.toUpperCase()}`;
            img.width = 36;
            img.height = 36;
            img.setAttribute('data-letter', letter);
            img.onerror = function () {
                // Fallback to the letter itself if the asset is missing
                const fallback = document.createElement('span');
                fallback.className = 'letter-fallback';
                fallback.textContent = letter.toUpperCase();
                this.replaceWith(fallback);
            };
            signs.appendChild(img);
        });
    }
    pill.appendChild(signs);
    
    // 4) Closing parenthesis
    const closeParen = document.createElement('span');
    closeParen.className = 'word-paren';
    closeParen.textContent = ')';
    closeParen.setAttribute('aria-hidden', 'true');
    pill.appendChild(closeParen);
    
    item.appendChild(pill);
    
    // Small caption under the pill
    const category = document.createElement('span');
    category.className = 'word-category';
    category.textContent = wordData.matched ? (wordData.category || 'Word') : 'Spelled out';
    item.appendChild(category);
    
    return item;
}

// Highlight one word in the sequence (used by timeline controls + playback)
function highlightWordIndex(index) {
    const sentence = appState.currentSentence;
    if (!sentence.length) return;
    
    if (index < 0) index = 0;
    if (index >= sentence.length) index = sentence.length - 1;
    appState.currentWordIndex = index;
    
    appState.currentSentence.forEach((_, i) => {
        const el = wordTimeline ? wordTimeline.querySelector(`.word-item[data-word-index="${i}"]`) : null;
        if (el) el.classList.toggle('active', i === index);
    });
    
    const activeEl = wordTimeline ? wordTimeline.querySelector(`.word-item[data-word-index="${index}"]`) : null;
    if (activeEl && typeof activeEl.scrollIntoView === 'function') {
        activeEl.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    }
}

// Stop any running timeline playback
function stopTimelinePlayback() {
    if (appState.timelineInterval) {
        clearInterval(appState.timelineInterval);
        appState.timelineInterval = null;
    }
    appState.isTimelinePlaying = false;
    if (timelinePlay) {
        timelinePlay.innerHTML = '<span class="control-icon">▶️</span> Play All';
    }
}

// Repeat sign animation - rebuild the sequence from the current input
function repeatSignAnimation() {
    const text = textInput.value.trim();
    if (!text) {
        showNotification('Nothing to repeat - type a message first');
        return;
    }
    buildSignSequence(text);
    showNotification('Replaying sign sequence');
}

// Re-render the sequence whenever the user edits the message
// (prevents a stale single-sign view from lingering after Show Signs)
function refreshSequenceIfShown() {
    if (appState.currentSentence.length > 0 && textInput.value.trim()) {
        buildSignSequence(textInput.value);
    }
}

// Timeline controls
function initTimelineControls() {
    if (timelinePrev) {
        timelinePrev.addEventListener('click', () => {
            stopTimelinePlayback();
            highlightWordIndex(appState.currentWordIndex - 1);
        });
    }
    
    if (timelineNext) {
        timelineNext.addEventListener('click', () => {
            stopTimelinePlayback();
            highlightWordIndex(appState.currentWordIndex + 1);
        });
    }
    
    if (timelinePlay) {
        timelinePlay.addEventListener('click', () => {
            const sentence = appState.currentSentence;
            if (!sentence.length) {
                showNotification('Show signs first, then press Play All');
                return;
            }
            
            // Second click acts as pause
            if (appState.isTimelinePlaying) {
                stopTimelinePlayback();
                return;
            }
            
            appState.isTimelinePlaying = true;
            timelinePlay.innerHTML = '<span class="control-icon">⏸️</span> Pause';
            highlightWordIndex(0);
            
            const delay = { slow: 1600, normal: 1000, fast: 600 }[appState.animationSpeed] || 1000;
            appState.timelineInterval = setInterval(() => {
                const next = appState.currentWordIndex + 1;
                if (next >= appState.currentSentence.length) {
                    stopTimelinePlayback();
                    // Play the matching sticker for the last emotional word
                    const lastWord = appState.currentSentence[appState.currentSentence.length - 1];
                    if (lastWord) {
                        triggerEmotionalSticker(lastWord.text);
                    }
                    return;
                }
                highlightWordIndex(next);
                triggerEmotionalSticker(appState.currentSentence[next].text);
            }, delay);
        });
    }
}

// Toggle animation speed
function toggleAnimationSpeed() {
    const speeds = ['slow', 'normal', 'fast'];
    const currentIndex = speeds.indexOf(appState.animationSpeed);
    const nextIndex = (currentIndex + 1) % speeds.length;
    appState.animationSpeed = speeds[nextIndex];
    
    const slowBtn = document.querySelector('.slow-btn');
    if (slowBtn) {
        slowBtn.innerHTML = `<span class="control-icon">${getSpeedIcon(appState.animationSpeed)}</span> ${appState.animationSpeed.charAt(0).toUpperCase() + appState.animationSpeed.slice(1)}`;
    }
    
    showNotification(`Animation speed: ${appState.animationSpeed}`);
}

function getSpeedIcon(speed) {
    switch(speed) {
        case 'slow': return '🐌';
        case 'normal': return '🚶';
        case 'fast': return '🚀';
        default: return '🚶';
    }
}

// Share translation
function shareTranslation() {
    const text = textInput.value.trim();
    if (!text) {
        showNotification('No text to share');
        return;
    }
    
    if (navigator.share) {
        navigator.share({
            title: 'StarSign Keyboard Translation',
            text: `Check out this sign language translation: "${text.substring(0, 100)}${text.length > 100 ? '...' : ''}"`,
            url: window.location.href
        }).then(() => {
            showNotification('Shared successfully');
        }).catch(error => {
            console.log('Share cancelled:', error);
        });
    } else {
        showNotification('Share functionality requires a modern browser');
    }
}

// Theme toggle
function toggleTheme() {
    console.log('Theme toggle clicked');
    // Implement theme switching if needed
    showNotification('Theme toggle - feature coming soon');
}

// PWA install handling
function checkPWAInstallPrompt() {
    // Installation prompt is intentionally disabled: this app is a
    // clean, instant-access web link with no service worker or install UI.
}

function handleInstallClick() {
    // No-op: install feature removed.
}

// Update status display
function updateStatus() {
    const onlineStatus = document.querySelector('.status-text');
    if (onlineStatus && navigator.onLine) {
        onlineStatus.textContent = 'Online';
        onlineStatus.style.color = 'var(--color-primary)';
    } else if (onlineStatus) {
        onlineStatus.textContent = 'Offline';
        onlineStatus.style.color = 'var(--color-text-muted)';
    }
}

// Show notification
function showNotification(message, duration = 3000) {
    // Remove existing notification
    const existingNotification = document.querySelector('.app-notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'app-notification';
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-icon">✨</span>
            <span class="notification-text">${message}</span>
        </div>
    `;
    
    // Add styles if not already present
    if (!document.querySelector('#notification-styles')) {
        const styleSheet = document.createElement('style');
        styleSheet.id = 'notification-styles';
        styleSheet.textContent = `
            .app-notification {
                position: fixed;
                bottom: 20px;
                right: 20px;
                background: linear-gradient(135deg, 
                    rgba(10, 14, 26, 0.95) 0%,
                    rgba(19, 24, 40, 0.95) 100%);
                backdrop-filter: blur(10px);
                border: 1px solid var(--color-primary);
                border-radius: var(--radius-md);
                padding: var(--spacing-sm) var(--spacing-md);
                box-shadow: var(--shadow-lg), var(--glow-primary);
                z-index: 1000;
                animation: slideUp 0.3s ease-out;
                display: flex;
                align-items: center;
                gap: var(--spacing-sm);
                max-width: 300px;
            }
            
            .notification-content {
                display: flex;
                align-items: center;
                gap: var(--spacing-sm);
            }
            
            .notification-icon {
                font-size: 1.2rem;
                color: var(--color-primary);
            }
            
            .notification-text {
                color: var(--color-text);
                font-size: 0.9rem;
            }
            
            @keyframes slideUp {
                from {
                    transform: translateY(100%);
                    opacity: 0;
                }
                to {
                    transform: translateY(0);
                    opacity: 1;
                }
            }
            
            @keyframes slideDown {
                from {
                    transform: translateY(0);
                    opacity: 1;
                }
                to {
                    transform: translateY(100%);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(styleSheet);
    }
    
    // Add to page
    document.body.appendChild(notification);
    
    // Auto-remove after duration
    setTimeout(() => {
        notification.style.animation = 'slideDown 0.3s ease-in forwards';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 300);
    }, duration);
}

// Word suggestion functionality
function updateWordSuggestions(text) {
    if (!suggestionBar) return;
    
    // Get the current word being typed (last word in input)
    const words = text.trim().split(/\s+/);
    const currentWord = words.length > 0 ? words[words.length - 1] : '';
    
    // Clear current suggestions
    suggestionBar.innerHTML = '';
    appState.currentSuggestions = [];
    
    if (!currentWord) {
        // Show placeholder when no word is being typed
        suggestionBar.classList.add('empty');
        suggestionBar.innerHTML = `
            <div class="suggestion-placeholder">
                <span class="suggestion-icon">💡</span>
                <span class="suggestion-text">Start typing to see word suggestions</span>
            </div>
        `;
        return;
    }
    
    // Search for words that start with the current word
    // Note: In a real implementation, we would import the dictionary
    // For now, we'll create a simple search function
    
    const suggestions = searchWordsInDictionary(currentWord);
    appState.currentSuggestions = suggestions;
    
    if (suggestions.length === 0) {
        suggestionBar.classList.add('empty');
        suggestionBar.innerHTML = `
            <div class="suggestion-placeholder">
                <span class="suggestion-icon">🔍</span>
                <span class="suggestion-text">No suggestions for "${currentWord}"</span>
            </div>
        `;
        return;
    }
    
    suggestionBar.classList.remove('empty');
    
    // Add suggestion items
    suggestions.forEach((suggestion, index) => {
        const suggestionItem = document.createElement('button');
        suggestionItem.className = 'suggestion-item';
        suggestionItem.setAttribute('role', 'option');
        suggestionItem.setAttribute('tabindex', '-1');
        suggestionItem.setAttribute('data-index', index);
        suggestionItem.setAttribute('aria-label', `Insert word: ${suggestion.word}`);
        
        suggestionItem.innerHTML = `
            <span class="suggestion-item-icon">${suggestion.icon || '📝'}</span>
            <span class="suggestion-word">${suggestion.word}</span>
            <span class="suggestion-category">${suggestion.category || 'Word'}</span>
        `;
        
        suggestionItem.addEventListener('click', () => handleSuggestionClick(suggestion.word, words.length - 1));
        suggestionItem.addEventListener('mousedown', () => suggestionItem.classList.add('key-pressed'));
        suggestionItem.addEventListener('mouseup', () => suggestionItem.classList.remove('key-pressed'));
        suggestionItem.addEventListener('mouseleave', () => suggestionItem.classList.remove('key-pressed'));
        
        suggestionBar.appendChild(suggestionItem);
    });
}

// Dictionary search using imported dictionary
function searchWordsInDictionary(prefix) {
    const prefixLower = prefix.toLowerCase();
    
    // Check if dictionary is available
    if (typeof searchWordsByPrefix === 'function') {
        // Use the imported dictionary function
        return searchWordsByPrefix(prefixLower);
    } else {
        // Fallback: search in the inline dictionary from dictionary.js structure
        // Get all words from all categories
        const allWords = [];
        
        // Grammar & Connectors
        const grammarWords = [
            { word: "the", icon: "📝", category: "Article" },
            { word: "in", icon: "📍", category: "Preposition" },
            { word: "of", icon: "🔗", category: "Preposition" },
            { word: "to", icon: "➡️", category: "Preposition" },
            { word: "and", icon: "➕", category: "Conjunction" },
            { word: "a", icon: "📝", category: "Article" },
            { word: "is", icon: "✅", category: "Verb" },
            { word: "are", icon: "✅", category: "Verb" },
            { word: "for", icon: "🎯", category: "Preposition" },
            { word: "with", icon: "🤝", category: "Preposition" },
            { word: "on", icon: "📱", category: "Preposition" },
            { word: "at", icon: "📍", category: "Preposition" },
            { word: "from", icon: "⬅️", category: "Preposition" },
            { word: "by", icon: "👤", category: "Preposition" },
            { word: "this", icon: "👉", category: "Pronoun" },
            { word: "that", icon: "👉", category: "Pronoun" },
            { word: "it", icon: "⚫", category: "Pronoun" },
            { word: "not", icon: "❌", category: "Adverb" },
            { word: "or", icon: "🤔", category: "Conjunction" },
            { word: "as", icon: "🔀", category: "Conjunction" }
        ];
        
        // Pronouns & Questions
        const pronounWords = [
            { word: "I", icon: "👆", category: "Pronoun" },
            { word: "you", icon: "👉", category: "Pronoun" },
            { word: "he", icon: "👨", category: "Pronoun" },
            { word: "she", icon: "👩", category: "Pronoun" },
            { word: "we", icon: "👥", category: "Pronoun" },
            { word: "they", icon: "👥", category: "Pronoun" },
            { word: "my", icon: "👆", category: "Possessive" },
            { word: "your", icon: "👉", category: "Possessive" },
            { word: "what", icon: "❓", category: "Question" },
            { word: "where", icon: "🗺️", category: "Question" },
            { word: "when", icon: "🕒", category: "Question" },
            { word: "who", icon: "👤", category: "Question" },
            { word: "why", icon: "🤔", category: "Question" },
            { word: "how", icon: "🔧", category: "Question" },
            { word: "which", icon: "🎯", category: "Question" }
        ];
        
        // Daily Verbs
        const verbWords = [
            { word: "need", icon: "🆘", category: "Verb" },
            { word: "want", icon: "❤️", category: "Verb" },
            { word: "help", icon: "🆘", category: "Verb" },
            { word: "go", icon: "🚶", category: "Verb" },
            { word: "come", icon: "👉", category: "Verb" },
            { word: "see", icon: "👁️", category: "Verb" },
            { word: "know", icon: "🧠", category: "Verb" },
            { word: "understand", icon: "💡", category: "Verb" },
            { word: "speak", icon: "🗣️", category: "Verb" },
            { word: "read", icon: "📖", category: "Verb" },
            { word: "write", icon: "✍️", category: "Verb" },
            { word: "eat", icon: "🍽️", category: "Verb" },
            { word: "drink", icon: "🥤", category: "Verb" },
            { word: "sleep", icon: "😴", category: "Verb" },
            { word: "wait", icon: "⏳", category: "Verb" },
            { word: "stop", icon: "🛑", category: "Verb" },
            { word: "call", icon: "📞", category: "Verb" },
            { word: "find", icon: "🔍", category: "Verb" },
            { word: "give", icon: "🎁", category: "Verb" },
            { word: "take", icon: "🤲", category: "Verb" },
            { word: "thank", icon: "🙏", category: "Verb" },
            { word: "love", icon: "❤️", category: "Verb" },
            { word: "feel", icon: "💗", category: "Verb" },
            { word: "am", icon: "✅", category: "Verb" },
            { word: "have", icon: "🤲", category: "Verb" },
            { word: "can", icon: "💪", category: "Verb" },
            { word: "please", icon: "🙏", category: "Verb" }
        ];
        
        // Daily Nouns & Places
        const nounWords = [
            { word: "hello", icon: "👋", category: "Greeting" },
            { word: "yes", icon: "✅", category: "Response" },
            { word: "no", icon: "❌", category: "Response" },
            { word: "sorry", icon: "😔", category: "Expression" },
            { word: "excuse", icon: "🙇", category: "Expression" },
            { word: "name", icon: "🏷️", category: "Noun" },
            { word: "time", icon: "🕒", category: "Noun" },
            { word: "day", icon: "☀️", category: "Noun" },
            { word: "water", icon: "💧", category: "Noun" },
            { word: "food", icon: "🍎", category: "Noun" },
            { word: "home", icon: "🏠", category: "Place" },
            { word: "hospital", icon: "🏥", category: "Place" },
            { word: "doctor", icon: "👨‍⚕️", category: "Person" },
            { word: "police", icon: "👮", category: "Person" },
            { word: "family", icon: "👨‍👩‍👧‍👦", category: "Noun" },
            { word: "friend", icon: "👫", category: "Person" },
            { word: "phone", icon: "📱", category: "Noun" },
            { word: "money", icon: "💰", category: "Noun" },
            { word: "address", icon: "🏠", category: "Noun" },
            { word: "bathroom", icon: "🚽", category: "Place" },
            { word: "emergency", icon: "🚨", category: "Situation" },
            { word: "pain", icon: "🤕", category: "Feeling" },
            { word: "happy", icon: "😊", category: "Feeling" },
            { word: "sad", icon: "😢", category: "Feeling" },
            { word: "tired", icon: "😴", category: "Feeling" },
            { word: "sick", icon: "🤒", category: "Feeling" },
            { word: "good", icon: "👍", category: "Adjective" },
            { word: "bad", icon: "👎", category: "Adjective" },
            { word: "today", icon: "📅", category: "Time" },
            { word: "now", icon: "⏱️", category: "Time" },
            { word: "later", icon: "⏰", category: "Time" },
            { word: "here", icon: "📍", category: "Place" },
            { word: "there", icon: "👉", category: "Place" },
            { word: "more", icon: "➕", category: "Quantity" },
            { word: "finish", icon: "🏁", category: "Verb" }
        ];
        
        // Combine all words
        allWords.push(...grammarWords, ...pronounWords, ...verbWords, ...nounWords);
        
        // Filter words that start with the prefix
        const matches = allWords.filter(wordObj => 
            wordObj.word.toLowerCase().startsWith(prefixLower)
        );
        
        // Return top 8 matches
        return matches.slice(0, 8);
    }
}

// Handle suggestion click
function handleSuggestionClick(word, wordIndex) {
    const text = textInput.value;
    const words = text.trim().split(/\s+/);
    
    if (wordIndex >= 0 && wordIndex < words.length) {
        // Replace the current word with the suggestion
        words[wordIndex] = word;
        textInput.value = words.join(' ');
        
        // Move cursor to end of the replaced word
        const newText = textInput.value;
        const cursorPos = newText.length;
        textInput.selectionStart = textInput.selectionEnd = cursorPos;
        
        // Trigger input event
        const inputEvent = new Event('input', { bubbles: true });
        textInput.dispatchEvent(inputEvent);
        
        // Focus the textarea
        textInput.focus();
        
        // Clear suggestions
        if (suggestionBar) {
            suggestionBar.innerHTML = '';
            suggestionBar.classList.add('empty');
            suggestionBar.innerHTML = `
                <div class="suggestion-placeholder">
                    <span class="suggestion-icon">✅</span>
                    <span class="suggestion-text">Inserted: "${word}"</span>
                </div>
            `;
            
            // Reset after a short delay
            setTimeout(() => {
                updateWordSuggestions(textInput.value);
            }, 1000);
        }
        
        // Show notification
        showNotification(`Inserted word: "${word}"`);
    }
}

// Global functions for animation controls
window.pauseAnimation = function() {
    stopTimelinePlayback();
    showNotification('Animation paused');
};

window.replayAnimation = function() {
    repeatSignAnimation();
};

// Let js/keyboard.js (its own typing path) request a quick-slot refresh
window.addEventListener('starsign:text-changed', (event) => {
    updateQuickSlotsFromInput((event.detail && event.detail.text) || textInput.value);
});

/* ============================================================
   Full-Screen Live Sticker Overlay
   Pops a large glowing SVG sticker whenever an emotional word
   (Hello, Thank You, Help, Yes, No, Happy, Love, Sorry, Emergency)
   is translated. Stickers are pulled from the inline <symbol>s
   defined in index.html and float/glow over the whole screen.
   ============================================================ */

function initStickerOverlay() {
    if (stickerClose) {
        stickerClose.addEventListener('click', hideSticker);
    }
    
    // Clicking the dimmed backdrop also dismisses the sticker
    if (stickerOverlay) {
        stickerOverlay.addEventListener('click', (event) => {
            if (event.target === stickerOverlay) hideSticker();
        });
    }
    
    // Escape closes the sticker
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && stickerOverlay && stickerOverlay.classList.contains('active')) {
            hideSticker();
        }
    });
}

// Look up the sticker config for a word, tolerating punctuation/spaces
function getStickerConfig(word) {
    if (!word) return null;
    const key = String(word).toLowerCase().replace(/[^a-z]/g, '');
    return appState.emotionalWords[key] || null;
}

// Queue + show a sticker for an emotional word
function triggerEmotionalSticker(word) {
    const config = getStickerConfig(word);
    if (!config) return false;
    
    appState.stickerQueue.push(config);
    if (!appState.isStickerShowing) {
        showNextSticker();
    }
    return true;
}

// Pull the next sticker off the queue and display it
function showNextSticker() {
    if (!stickerOverlay) return;
    
    const config = appState.stickerQueue.shift();
    if (!config) {
        appState.isStickerShowing = false;
        return;
    }
    
    appState.isStickerShowing = true;
    
    // Render the configured emoji as a giant 150px HTML sticker.
    // (HTML emoji render in full colour everywhere, unlike SVG <text>.)
    if (stickerSvg) {
        stickerSvg.style.display = 'none';
    }
    if (stickerContainer) {
        let emojiEl = stickerContainer.querySelector('.sticker-emoji');
        if (!emojiEl) {
            emojiEl = document.createElement('div');
            emojiEl.className = 'sticker-emoji';
            emojiEl.setAttribute('role', 'img');
            stickerContainer.insertBefore(emojiEl, stickerContainer.firstChild);
        }
        emojiEl.textContent = config.emoji;
        emojiEl.setAttribute('aria-label', config.label);
    }
    
    if (stickerText) {
        stickerText.textContent = config.label;
    }
    
    if (stickerContainer) {
        stickerContainer.className = `sticker-container sticker-${config.tone}`;
        // Restart entrance animation each time
        stickerContainer.style.animation = 'none';
        void stickerContainer.offsetWidth;
        stickerContainer.style.animation = '';
    }
    
    stickerOverlay.classList.add('active');
    stickerOverlay.setAttribute('aria-hidden', 'false');
    
    // Auto-dismiss after a few seconds, then show the next queued sticker
    clearTimeout(appState.stickerTimer);
    appState.stickerTimer = setTimeout(() => {
        hideSticker();
        if (appState.stickerQueue.length) {
            setTimeout(showNextSticker, 250);
        }
    }, 3200);
}

// Hide the current sticker
function hideSticker() {
    if (!stickerOverlay) return;
    clearTimeout(appState.stickerTimer);
    stickerOverlay.classList.remove('active');
    stickerOverlay.setAttribute('aria-hidden', 'true');
    appState.isStickerShowing = false;
    
    if (appState.stickerQueue.length) {
        setTimeout(showNextSticker, 250);
    }
}

/* ============================================================
   Transparent ASL sign images
   The hand-sign PNGs in assets/ are drawn on a white card.
   This helper copies each sign onto an offscreen <canvas>,
   clears every near-white pixel (R, G and B all above 230) to
   full transparency, and swaps the element's src for the
   resulting PNG data URL. It runs for the alphabet keys, the
   number keys, the Sign Preview panel and the Sign Language
   Output sequence player. Everything happens locally, so the
   app keeps working offline.
   ============================================================ */

const TransparentSigns = (function () {
    'use strict';
    
    // A pixel counts as background when every channel is above this value
    const WHITE_CHANNEL_THRESHOLD = 230;
    
    // One transparent data URL per source file, shared between all keys
    const dataUrlCache = new Map();
    
    // Images that were already handled (prevents endless load loops)
    const processedImages = new WeakSet();
    
    // Only ASL hand-sign artwork is processed - never the logo or icons
    function isSignImage(image) {
        if (!image || image.tagName !== 'IMG') return false;
        
        if (image.classList.contains('key-sign-image') ||
            image.classList.contains('letter-image') ||
            image.classList.contains('sign-preview-image')) {
            return true;
        }
        
        // Single-character sign files: assets/a.png ... assets/z.png, assets/0.png ... assets/9.png
        const src = image.getAttribute('src') || '';
        return /(^|\/)assets\/[a-z0-9]\.png(\?.*)?$/i.test(src);
    }
    
    // Load an image element from a URL for the fallback path
    function loadImage(url) {
        return new Promise((resolve, reject) => {
            const image = new Image();
            image.crossOrigin = 'anonymous';
            image.onload = () => resolve(image);
            image.onerror = () => reject(new Error(`Failed to load ${url}`));
            image.src = url;
        });
    }
    
    // Paint the image on a canvas, clear near-white pixels and return a PNG data URL
    function makeTransparent(image, width, height) {
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        
        const context = canvas.getContext('2d', { willReadFrequently: true });
        if (!context) return null;
        
        context.drawImage(image, 0, 0, width, height);
        
        // Reading the pixels throws a SecurityError for a tainted canvas
        const imageData = context.getImageData(0, 0, width, height);
        const pixels = imageData.data;
        
        for (let i = 0; i < pixels.length; i += 4) {
            if (pixels[i] > WHITE_CHANNEL_THRESHOLD &&
                pixels[i + 1] > WHITE_CHANNEL_THRESHOLD &&
                pixels[i + 2] > WHITE_CHANNEL_THRESHOLD) {
                pixels[i + 3] = 0; // Fully transparent background pixel
            }
        }
        
        context.putImageData(imageData, 0, 0);
        return canvas.toDataURL('image/png');
    }
    
    // Convert one loaded sign <img> in place
    async function processSignImage(image) {
        if (!isSignImage(image) || processedImages.has(image)) return;
        
        const src = image.getAttribute('src') || '';
        if (!src || src.startsWith('data:')) return;
        
        // Wait for the real load event when the bytes are not ready yet
        if (!image.complete || !image.naturalWidth) return;
        
        processedImages.add(image);
        
        // Reuse the converted PNG if another key shows the same file
        if (dataUrlCache.has(src)) {
            image.src = dataUrlCache.get(src);
            return;
        }
        
        const width = image.naturalWidth;
        const height = image.naturalHeight;
        let dataUrl = null;
        
        try {
            // Preferred path: the element is same-origin, so the canvas stays clean
            dataUrl = makeTransparent(image, width, height);
        } catch (error) {
            // Fallback: fetch the bytes first (handles strict CORS / file:// cases)
            try {
                const response = await fetch(src, { cache: 'force-cache' });
                if (!response.ok) throw new Error(`HTTP ${response.status}`);
                
                const blob = await response.blob();
                const objectUrl = URL.createObjectURL(blob);
                
                try {
                    const source = await loadImage(objectUrl);
                    dataUrl = makeTransparent(
                        source,
                        source.naturalWidth || width,
                        source.naturalHeight || height
                    );
                } finally {
                    URL.revokeObjectURL(objectUrl);
                }
            } catch (fetchError) {
                // Keep the original artwork rather than breaking the UI
                console.warn('Transparent sign image skipped:', src, fetchError);
            }
        }
        
        if (!dataUrl) {
            processedImages.delete(image);
            return;
        }
        
        dataUrlCache.set(src, dataUrl);
        image.src = dataUrl;
    }
    
    // Process an <img> element or every <img> inside a node
    function scan(root) {
        if (!root) return;
        if (root.tagName === 'IMG') {
            processSignImage(root);
            return;
        }
        if (typeof root.querySelectorAll === 'function') {
            root.querySelectorAll('img').forEach(processSignImage);
        }
    }
    
    // Start watching for sign images (present now or added later)
    function init() {
        if (!document.body) return;
        
        // Signs that are already in the markup
        scan(document.body);
        
        // Capture-phase load listener catches every <img>, including the keys
        // built by js/keyboard.js and the timeline images built by this file
        document.addEventListener('load', (event) => {
            const target = event.target;
            if (target && target.tagName === 'IMG') {
                processSignImage(target);
            }
        }, true);
        
        // Watch for new keys and preview swaps so their signs are converted too
        if (typeof MutationObserver === 'function') {
            const observer = new MutationObserver((mutations) => {
                mutations.forEach((mutation) => {
                    if (mutation.type === 'attributes') {
                        processSignImage(mutation.target);
                        return;
                    }
                    mutation.addedNodes.forEach(scan);
                });
            });
            
            observer.observe(document.body, {
                childList: true,
                subtree: true,
                attributes: true,
                attributeFilter: ['src']
            });
        }
    }
    
    return {
        init: init,
        processSignImage: processSignImage,
        processAll: () => scan(document.body)
    };
})();

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', initApp);

// Handle online/offline status
window.addEventListener('online', updateStatus);
window.addEventListener('offline', updateStatus);

// Handle beforeunload to save state
window.addEventListener('beforeunload', () => {
    if (textInput.value.trim()) {
        localStorage.setItem('starsign-last-text', textInput.value);
    }
});

// Load saved text on startup
window.addEventListener('load', () => {
    const savedText = localStorage.getItem('starsign-last-text');
    if (savedText) {
        textInput.value = savedText;
        const inputEvent = new Event('input', { bubbles: true });
        textInput.dispatchEvent(inputEvent);
    }
});