// StarSign Keyboard - Essential English Words Dictionary
// 100 essential words mapped to visual hand-sign icons and categories

const essentialWordsDictionary = {
    // Grammar & Connectors (20 words)
    "grammar": [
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
    ],
    
    // Pronouns & Questions (15 words)
    "pronouns": [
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
    ],
    
    // Daily Verbs (28 words)
    "verbs": [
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
    ],
    
    // Daily Nouns & Places (37 words)
    "nouns": [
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
    ]
};

// Helper function to get all words as a flat array for searching
function getAllWords() {
    const allWords = [];
    
    // Add all categories
    Object.values(essentialWordsDictionary).forEach(category => {
        category.forEach(wordObj => {
            allWords.push(wordObj);
        });
    });
    
    return allWords;
}

// Helper function to search words by prefix
function searchWordsByPrefix(prefix) {
    if (!prefix || prefix.trim() === '') {
        return [];
    }
    
    const searchTerm = prefix.toLowerCase();
    const allWords = getAllWords();
    
    return allWords.filter(wordObj => 
        wordObj.word.toLowerCase().startsWith(searchTerm)
    ).slice(0, 8); // Limit to 8 suggestions
}

// Helper function to search words by category
function getWordsByCategory(category) {
    return essentialWordsDictionary[category] || [];
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        essentialWordsDictionary,
        getAllWords,
        searchWordsByPrefix,
        getWordsByCategory
    };
}