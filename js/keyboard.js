// StarSign Keyboard - Keyboard Module
// Handles sign language keyboard functionality

const KeyboardModule = (function() {
    'use strict';
    
    // Keyboard state
    let state = {
        shiftActive: false,
        capsLock: false,
        currentLayout: 'qwerty',
        keyboardKeys: [],
        pressedKeys: new Set()
    };
    
    // Initialize keyboard module
    function init() {
        console.log('Keyboard module initializing...');
        
        // Create keyboard layout
        createKeyboardLayout();
        
        // Set up keyboard event listeners
        setupKeyboardEvents();
        
        // Load sign language data
        loadSignLanguageData();
        
        console.log('Keyboard module ready');
    }
    
    // Create keyboard layout
    function createKeyboardLayout() {
        const keyboard = document.getElementById('keyboard');
        if (!keyboard) return;
        
        // Number row (0-9)
        const numberRow = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];
        
        // QWERTY layout for demonstration
        const qwertyLayout = [
            ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
            ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
            ['Z', 'X', 'C', 'V', 'B', 'N', 'M']
        ];
        
        keyboard.innerHTML = '';
        
        // Create number row
        const numberRowElement = document.createElement('div');
        numberRowElement.className = 'keyboard-row number-row';
        
        numberRow.forEach(number => {
            const keyElement = createKeyElement(number);
            state.keyboardKeys.push(keyElement);
            numberRowElement.appendChild(keyElement);
        });
        
        keyboard.appendChild(numberRowElement);
        
        // Create QWERTY rows
        qwertyLayout.forEach((row, rowIndex) => {
            const rowElement = document.createElement('div');
            rowElement.className = 'keyboard-row';
            
            row.forEach(letter => {
                const keyElement = createKeyElement(letter);
                state.keyboardKeys.push(keyElement);
                rowElement.appendChild(keyElement);
            });
            
            keyboard.appendChild(rowElement);
        });
    }
    
    // Create individual key element
    function createKeyElement(letter) {
        const key = document.createElement('button');
        key.className = 'keyboard-key';
        key.setAttribute('data-letter', letter);
        key.setAttribute('data-keycode', `Key${letter}`);
        key.setAttribute('role', 'button');
        key.setAttribute('tabindex', '0');
        key.setAttribute('aria-label', `Sign language key for letter ${letter}`);
        
        // Get image URL for this letter
        const imageUrl = getSignImageUrl(letter);
        
        // Key content with large, sharp ASL sign image (no circular wrapper)
        key.innerHTML = `
            <span class="key-letter">${letter}</span>
            <img src="${imageUrl}" 
                 alt="ASL sign for ${letter}"
                 class="key-sign-image"
                 data-letter="${letter}"
                 onerror="this.onerror=null; this.src='assets/a.png'; console.error('Failed to load sign image for ${letter}');" />
        `;
        
        // Event listeners
        key.addEventListener('click', handleKeyClick);
        key.addEventListener('mousedown', handleKeyDown);
        key.addEventListener('mouseup', handleKeyUp);
        key.addEventListener('mouseleave', handleKeyUp);
        key.addEventListener('touchstart', handleKeyDown);
        key.addEventListener('touchend', handleKeyUp);
        
        return key;
    }
    
    // Get sign image URL for letter
    function getSignImageUrl(letter) {
        // Check if it's a number (0-9)
        if (/^[0-9]$/.test(letter)) {
            return `assets/${letter}.png`;
        }
        // Check if it's a letter (A-Z)
        else if (/^[A-Z]$/.test(letter)) {
            return `assets/${letter.toLowerCase()}.png`;
        }
        // Default fallback
        return 'assets/a.png';
    }
    
    // Set up keyboard events
    function setupKeyboardEvents() {
        // Physical keyboard support
        document.addEventListener('keydown', handlePhysicalKeyDown);
        document.addEventListener('keyup', handlePhysicalKeyUp);
        
        // Modifier key events
        const shiftKey = document.querySelector('.shift-key');
        const spaceKey = document.querySelector('.space-key');
        const enterKey = document.querySelector('.enter-key');
        const backspaceKey = document.querySelector('.backspace-key');
        const clearKey = document.querySelector('.clear-key');
        
        if (shiftKey) {
            shiftKey.addEventListener('click', toggleShift);
            shiftKey.addEventListener('mousedown', () => state.shiftActive = true);
            shiftKey.addEventListener('mouseup', () => state.shiftActive = false);
        }
        
        if (spaceKey) spaceKey.addEventListener('click', () => insertText(' '));
        if (enterKey) enterKey.addEventListener('click', () => insertText('\n'));
        if (backspaceKey) backspaceKey.addEventListener('click', backspace);
        if (clearKey) clearKey.addEventListener('click', clearText);
    }
    
    // Handle virtual key click
    function handleKeyClick(event) {
        event.preventDefault();
        const key = event.currentTarget;
        const letter = key.getAttribute('data-letter');
        
        // Get the actual letter (with shift/caps consideration)
        const actualLetter = getActualLetter(letter);
        
        // Insert the letter
        insertText(actualLetter);
        
        // Show visual feedback
        highlightKey(key);
        
        // Update current sign display
        updateSignDisplay(letter);
    }
    
    // Handle key down (for visual feedback)
    function handleKeyDown(event) {
        event.preventDefault();
        const key = event.currentTarget;
        key.classList.add('key-pressed');
        state.pressedKeys.add(key);
    }
    
    // Handle key up (for visual feedback)
    function handleKeyUp(event) {
        event.preventDefault();
        const key = event.currentTarget;
        key.classList.remove('key-pressed');
        state.pressedKeys.delete(key);
    }
    
    // Handle physical keyboard key down
    function handlePhysicalKeyDown(event) {
        // Prevent default for keys we handle
        if (event.key.length === 1 && /[a-zA-Z]/.test(event.key)) {
            event.preventDefault();
            
            const letter = event.key.toUpperCase();
            const actualLetter = state.shiftActive || state.capsLock ? 
                event.key.toUpperCase() : event.key.toLowerCase();
            
            insertText(actualLetter);
            
            // Find and highlight the corresponding virtual key
            const virtualKey = state.keyboardKeys.find(
                key => key.getAttribute('data-letter') === letter
            );
            
            if (virtualKey) {
                highlightKey(virtualKey);
                updateSignDisplay(letter);
            }
        }
        
        // Handle special keys
        switch(event.key) {
            case ' ':
                event.preventDefault();
                insertText(' ');
                break;
            case 'Enter':
                event.preventDefault();
                insertText('\n');
                break;
            case 'Backspace':
                event.preventDefault();
                backspace();
                break;
            case 'Shift':
                state.shiftActive = true;
                updateShiftIndicator();
                break;
            case 'CapsLock':
                state.capsLock = !state.capsLock;
                updateCapsLockIndicator();
                break;
        }
    }
    
    // Handle physical keyboard key up
    function handlePhysicalKeyUp(event) {
        if (event.key === 'Shift') {
            state.shiftActive = false;
            updateShiftIndicator();
        }
        
        // Remove highlight from all keys
        state.keyboardKeys.forEach(key => {
            key.classList.remove('key-pressed');
        });
        state.pressedKeys.clear();
    }
    
    // Get actual letter considering shift/caps
    function getActualLetter(letter) {
        if (state.shiftActive || state.capsLock) {
            return letter;
        } else {
            return letter.toLowerCase();
        }
    }
    
    // Insert text into textarea
    function insertText(text) {
        const textInput = document.getElementById('text-input');
        if (!textInput) return;
        
        const start = textInput.selectionStart;
        const end = textInput.selectionEnd;
        
        // Insert text at cursor position
        textInput.value = textInput.value.substring(0, start) + 
                         text + 
                         textInput.value.substring(end);
        
        // Move cursor to after inserted text
        textInput.selectionStart = textInput.selectionEnd = start + text.length;
        
        // Trigger input event
        const inputEvent = new Event('input', { bubbles: true });
        textInput.dispatchEvent(inputEvent);
        
        // Focus the textarea
        textInput.focus();
        
        // Let app.js refilter the 5 quick-select slots from the dictionary
        notifyTextChanged(textInput.value);
    }
    
    // Announce text changes so the quick-select slots can refilter
    function notifyTextChanged(text) {
        window.dispatchEvent(new CustomEvent('starsign:text-changed', {
            detail: { text: text }
        }));
    }
    
    // Backspace functionality
    function backspace() {
        const textInput = document.getElementById('text-input');
        if (!textInput) return;
        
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
        
        // Refilter the quick-select slots after deleting
        notifyTextChanged(textInput.value);
    }
    
    // Clear all text
    function clearText() {
        const textInput = document.getElementById('text-input');
        if (!textInput) return;
        
        textInput.value = '';
        textInput.focus();
        
        // Trigger input event
        const inputEvent = new Event('input', { bubbles: true });
        textInput.dispatchEvent(inputEvent);
        
        // Reset the quick-select slots to their defaults
        notifyTextChanged('');
    }
    
    // Toggle shift state
    function toggleShift() {
        state.shiftActive = !state.shiftActive;
        updateShiftIndicator();
        updateKeyLabels();
    }
    
    // Update shift indicator
    function updateShiftIndicator() {
        const shiftKey = document.querySelector('.shift-key');
        if (!shiftKey) return;
        
        if (state.shiftActive) {
            shiftKey.classList.add('active');
            shiftKey.style.boxShadow = '0 0 20px var(--color-primary-glow)';
        } else {
            shiftKey.classList.remove('active');
            shiftKey.style.boxShadow = '';
        }
    }
    
    // Update caps lock indicator
    function updateCapsLockIndicator() {
        console.log('Caps Lock:', state.capsLock ? 'ON' : 'OFF');
        // Visual indicator could be added here
    }
    
    // Update key labels based on shift/caps state
    function updateKeyLabels() {
        state.keyboardKeys.forEach(key => {
            const letter = key.getAttribute('data-letter');
            const keyLetter = key.querySelector('.key-letter');
            
            if (keyLetter) {
                keyLetter.textContent = getActualLetter(letter);
            }
        });
    }
    
    // Highlight a key with visual feedback
    function highlightKey(key) {
        key.classList.add('key-activated');
        key.style.transform = 'scale(0.9)';
        key.style.boxShadow = '0 0 20px var(--color-primary-glow)';
        
        setTimeout(() => {
            key.classList.remove('key-activated');
            key.style.transform = '';
            key.style.boxShadow = '';
        }, 200);
    }
    
    // Update sign display with current letter and image preview
    function updateSignDisplay(letter) {
        const signLetter = document.getElementById('sign-preview-letter');
        const signDescription = document.getElementById('sign-preview-description');
        const signPreviewImage = document.getElementById('sign-preview-image');
        const signPlaceholder = document.getElementById('sign-preview-placeholder');
        
        // Get image URL for this letter
        const imageUrl = getSignImageUrl(letter);
        
        if (signLetter) {
            signLetter.textContent = letter;
        }
        
        if (signDescription) {
            // Add sign description based on letter
            const signDescriptions = {
                'A': 'Fist with thumb alongside fingers',
                'B': 'Flat hand with fingers together',
                'C': 'Curved hand like the letter C',
                'D': 'Index finger pointing up',
                'E': 'Fist with fingers curled in',
                'F': 'Index finger and thumb forming circle',
                'G': 'Index finger pointing to side',
                'H': 'Index and middle fingers pointing to side',
                'I': 'Pinky finger extended',
                'J': 'Pinky finger tracing letter J',
                'K': 'Index and middle fingers forming V',
                'L': 'Index finger and thumb forming L',
                'M': 'Fist with three fingers folded over thumb',
                'N': 'Fist with two fingers folded over thumb',
                'O': 'Fingers forming circle',
                'P': 'Index finger pointing down, middle finger across',
                'Q': 'Index finger pointing down, thumb extended',
                'R': 'Index and middle fingers crossed',
                'S': 'Fist with thumb over fingers',
                'T': 'Fist with thumb between index and middle fingers',
                'U': 'Index and middle fingers extended together',
                'V': 'Index and middle fingers forming V',
                'W': 'Three fingers extended (thumb, index, middle)',
                'X': 'Index finger bent like a hook',
                'Y': 'Thumb and pinky extended',
                'Z': 'Index finger tracing letter Z'
            };
            
            const description = signDescriptions[letter] || `American Sign Language for '${letter}'`;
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
                signPreviewImage.alt = `ASL sign for ${letter}`;
                signPreviewImage.classList.add('loaded');
                
                // Hide placeholder when image loads
                if (signPlaceholder) {
                    signPlaceholder.style.opacity = '0';
                }
            };
            img.onerror = () => {
                // Fallback to default image
                signPreviewImage.src = 'assets/a.png';
                signPreviewImage.alt = `ASL sign for ${letter} (fallback)`;
                signPreviewImage.classList.add('loaded');
                console.error(`Failed to load sign image for ${letter}`);
                
                // Hide placeholder even on error
                if (signPlaceholder) {
                    signPlaceholder.style.opacity = '0';
                }
            };
            img.src = imageUrl;
        }
    }
    
    // Load sign language data (placeholder)
    function loadSignLanguageData() {
        console.log('Loading sign language data...');
        // In a real app, this would load actual sign language images/data
        // from the assets/Asl_alphabet_gallaudet.svg file
        
        // For now, just log that we would load the SVG
        console.log('Would load sign images from: assets/Asl_alphabet_gallaudet.svg');
    }
    
    // Public API
    return {
        init: init,
        toggleShift: toggleShift,
        insertText: insertText,
        backspace: backspace,
        clearText: clearText,
        getState: () => ({ ...state })
    };
})();

// Initialize keyboard module when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    KeyboardModule.init();
});

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = KeyboardModule;
}