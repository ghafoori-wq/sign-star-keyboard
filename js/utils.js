// StarSign Keyboard - Utility Functions
// Shared utility functions for the application

const Utils = (function() {
    'use strict';
    
    // DOM Utilities
    const DOM = {
        // Create element with attributes
        create: (tag, attributes = {}, children = []) => {
            const element = document.createElement(tag);
            
            // Set attributes
            Object.entries(attributes).forEach(([key, value]) => {
                if (key === 'className') {
                    element.className = value;
                } else if (key === 'textContent') {
                    element.textContent = value;
                } else if (key === 'innerHTML') {
                    element.innerHTML = value;
                } else if (key.startsWith('data-')) {
                    element.setAttribute(key, value);
                } else if (key.startsWith('aria-')) {
                    element.setAttribute(key, value);
                } else if (key.startsWith('on') && typeof value === 'function') {
                    element.addEventListener(key.substring(2).toLowerCase(), value);
                } else {
                    element.setAttribute(key, value);
                }
            });
            
            // Append children
            children.forEach(child => {
                if (typeof child === 'string') {
                    element.appendChild(document.createTextNode(child));
                } else if (child instanceof Node) {
                    element.appendChild(child);
                }
            });
            
            return element;
        },
        
        // Query selector with optional parent
        $: (selector, parent = document) => parent.querySelector(selector),
        
        // Query selector all
        $$: (selector, parent = document) => Array.from(parent.querySelectorAll(selector)),
        
        // Add event listener with cleanup
        on: (element, event, handler, options = {}) => {
            element.addEventListener(event, handler, options);
            return () => element.removeEventListener(event, handler, options);
        },
        
        // Remove all children from element
        clear: (element) => {
            while (element.firstChild) {
                element.removeChild(element.firstChild);
            }
        },
        
        // Toggle class on element
        toggleClass: (element, className, force) => {
            if (force !== undefined) {
                element.classList.toggle(className, force);
            } else {
                element.classList.toggle(className);
            }
        },
        
        // Check if element has class
        hasClass: (element, className) => element.classList.contains(className),
        
        // Show element
        show: (element, display = 'block') => {
            element.style.display = display;
        },
        
        // Hide element
        hide: (element) => {
            element.style.display = 'none';
        },
        
        // Fade in element
        fadeIn: (element, duration = 300) => {
            element.style.opacity = '0';
            element.style.display = 'block';
            
            let start = null;
            const animate = (timestamp) => {
                if (!start) start = timestamp;
                const progress = timestamp - start;
                const opacity = Math.min(progress / duration, 1);
                
                element.style.opacity = opacity.toString();
                
                if (progress < duration) {
                    requestAnimationFrame(animate);
                }
            };
            
            requestAnimationFrame(animate);
        },
        
        // Fade out element
        fadeOut: (element, duration = 300) => {
            let start = null;
            const initialOpacity = parseFloat(window.getComputedStyle(element).opacity);
            
            const animate = (timestamp) => {
                if (!start) start = timestamp;
                const progress = timestamp - start;
                const opacity = Math.max(initialOpacity - (progress / duration), 0);
                
                element.style.opacity = opacity.toString();
                
                if (progress < duration) {
                    requestAnimationFrame(animate);
                } else {
                    element.style.display = 'none';
                    element.style.opacity = initialOpacity.toString();
                }
            };
            
            requestAnimationFrame(animate);
        }
    };
    
    // String Utilities
    const StringUtils = {
        // Capitalize first letter
        capitalize: (str) => {
            if (!str) return '';
            return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
        },
        
        // Truncate string with ellipsis
        truncate: (str, length, ellipsis = '...') => {
            if (str.length <= length) return str;
            return str.substring(0, length - ellipsis.length) + ellipsis;
        },
        
        // Convert to camelCase
        toCamelCase: (str) => {
            return str.replace(/[-_\s]+(.)?/g, (_, c) => c ? c.toUpperCase() : '')
                     .replace(/^(.)/, (c) => c.toLowerCase());
        },
        
        // Convert to kebab-case
        toKebabCase: (str) => {
            return str.replace(/([a-z])([A-Z])/g, '$1-$2')
                     .replace(/[\s_]+/g, '-')
                     .toLowerCase();
        },
        
        // Sanitize string for HTML
        sanitize: (str) => {
            const div = document.createElement('div');
            div.textContent = str;
            return div.innerHTML;
        },
        
        // Generate random string
        randomString: (length = 8) => {
            const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
            let result = '';
            for (let i = 0; i < length; i++) {
                result += chars.charAt(Math.floor(Math.random() * chars.length));
            }
            return result;
        }
    };
    
    // Array Utilities
    const ArrayUtils = {
        // Shuffle array (Fisher-Yates algorithm)
        shuffle: (array) => {
            const shuffled = [...array];
            for (let i = shuffled.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
            }
            return shuffled;
        },
        
        // Remove duplicates from array
        unique: (array) => {
            return [...new Set(array)];
        },
        
        // Group array by key
        groupBy: (array, key) => {
            return array.reduce((groups, item) => {
                const groupKey = item[key];
                if (!groups[groupKey]) {
                    groups[groupKey] = [];
                }
                groups[groupKey].push(item);
                return groups;
            }, {});
        },
        
        // Flatten nested array
        flatten: (array) => {
            return array.reduce((flat, item) => {
                return flat.concat(Array.isArray(item) ? ArrayUtils.flatten(item) : item);
            }, []);
        },
        
        // Find index by predicate
        findIndex: (array, predicate) => {
            for (let i = 0; i < array.length; i++) {
                if (predicate(array[i], i, array)) {
                    return i;
                }
            }
            return -1;
        }
    };
    
    // Object Utilities
    const ObjectUtils = {
        // Deep clone object
        clone: (obj) => {
            return JSON.parse(JSON.stringify(obj));
        },
        
        // Merge objects deeply
        merge: (target, ...sources) => {
            sources.forEach(source => {
                for (const key in source) {
                    if (source[key] && typeof source[key] === 'object' && !Array.isArray(source[key])) {
                        if (!target[key] || typeof target[key] !== 'object') {
                            target[key] = {};
                        }
                        ObjectUtils.merge(target[key], source[key]);
                    } else {
                        target[key] = source[key];
                    }
                }
            });
            return target;
        },
        
        // Pick specific properties from object
        pick: (obj, keys) => {
            return keys.reduce((result, key) => {
                if (obj.hasOwnProperty(key)) {
                    result[key] = obj[key];
                }
                return result;
            }, {});
        },
        
        // Omit specific properties from object
        omit: (obj, keys) => {
            const result = { ...obj };
            keys.forEach(key => {
                delete result[key];
            });
            return result;
        },
        
        // Check if object is empty
        isEmpty: (obj) => {
            return Object.keys(obj).length === 0;
        }
    };
    
    // Date Utilities
    const DateUtils = {
        // Format date
        format: (date, format = 'YYYY-MM-DD') => {
            const d = new Date(date);
            const year = d.getFullYear();
            const month = String(d.getMonth() + 1).padStart(2, '0');
            const day = String(d.getDate()).padStart(2, '0');
            const hours = String(d.getHours()).padStart(2, '0');
            const minutes = String(d.getMinutes()).padStart(2, '0');
            const seconds = String(d.getSeconds()).padStart(2, '0');
            
            return format
                .replace('YYYY', year)
                .replace('MM', month)
                .replace('DD', day)
                .replace('HH', hours)
                .replace('mm', minutes)
                .replace('ss', seconds);
        },
        
        // Get relative time (e.g., "2 hours ago")
        relativeTime: (date) => {
            const now = new Date();
            const diff = now - new Date(date);
            
            const minute = 60 * 1000;
            const hour = minute * 60;
            const day = hour * 24;
            const week = day * 7;
            const month = day * 30;
            const year = day * 365;
            
            if (diff < minute) return 'just now';
            if (diff < hour) return Math.floor(diff / minute) + ' minutes ago';
            if (diff < day) return Math.floor(diff / hour) + ' hours ago';
            if (diff < week) return Math.floor(diff / day) + ' days ago';
            if (diff < month) return Math.floor(diff / week) + ' weeks ago';
            if (diff < year) return Math.floor(diff / month) + ' months ago';
            return Math.floor(diff / year) + ' years ago';
        },
        
        // Add days to date
        addDays: (date, days) => {
            const result = new Date(date);
            result.setDate(result.getDate() + days);
            return result;
        },
        
        // Check if date is today
        isToday: (date) => {
            const today = new Date();
            const checkDate = new Date(date);
            return today.toDateString() === checkDate.toDateString();
        }
    };
    
    // Storage Utilities
    const Storage = {
        // Local storage with JSON support
        set: (key, value) => {
            try {
                localStorage.setItem(key, JSON.stringify(value));
                return true;
            } catch (error) {
                console.error('LocalStorage set error:', error);
                return false;
            }
        },
        
        // Get from local storage
        get: (key, defaultValue = null) => {
            try {
                const value = localStorage.getItem(key);
                return value ? JSON.parse(value) : defaultValue;
            } catch (error) {
                console.error('LocalStorage get error:', error);
                return defaultValue;
            }
        },
        
        // Remove from local storage
        remove: (key) => {
            try {
                localStorage.removeItem(key);
                return true;
            } catch (error) {
                console.error('LocalStorage remove error:', error);
                return false;
            }
        },
        
        // Clear all local storage
        clear: () => {
            try {
                localStorage.clear();
                return true;
            } catch (error) {
                console.error('LocalStorage clear error:', error);
                return false;
            }
        },
        
        // Session storage with JSON support
        sessionSet: (key, value) => {
            try {
                sessionStorage.setItem(key, JSON.stringify(value));
                return true;
            } catch (error) {
                console.error('SessionStorage set error:', error);
                return false;
            }
        },
        
        sessionGet: (key, defaultValue = null) => {
            try {
                const value = sessionStorage.getItem(key);
                return value ? JSON.parse(value) : defaultValue;
            } catch (error) {
                console.error('SessionStorage get error:', error);
                return defaultValue;
            }
        },
        
        sessionRemove: (key) => {
            try {
                sessionStorage.removeItem(key);
                return true;
            } catch (error) {
                console.error('SessionStorage remove error:', error);
                return false;
            }
        }
    };
    
    // Validation Utilities
    const Validation = {
        // Check if value is empty
        isEmpty: (value) => {
            return value === null || value === undefined || 
                   (typeof value === 'string' && value.trim() === '') ||
                   (Array.isArray(value) && value.length === 0) ||
                   (typeof value === 'object' && Object.keys(value).length === 0);
        },
        
        // Validate email
        isEmail: (email) => {
            const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            return regex.test(email);
        },
        
        // Validate URL
        isUrl: (url) => {
            try {
                new URL(url);
                return true;
            } catch {
                return false;
            }
        },
        
        // Validate phone number (simple)
        isPhone: (phone) => {
            const regex = /^[\+]?[1-9][\d]{0,15}$/;
            return regex.test(phone.replace(/[\s\-\(\)]/g, ''));
        },
        
        // Check if value is number
        isNumber: (value) => {
            return !isNaN(parseFloat(value)) && isFinite(value);
        },
        
        // Check length constraints
        isLength: (value, min, max) => {
            const length = value.length;
            return length >= min && length <= max;
        }
    };
    
    // Animation Utilities
    const Animation = {
        // Animate element with requestAnimationFrame
        animate: (element, properties, duration = 300, easing = 'ease') => {
            return new Promise((resolve) => {
                const startTime = performance.now();
                const startValues = {};
                
                // Get computed start values
                const computedStyle = window.getComputedStyle(element);
                Object.keys(properties).forEach(key => {
                    startValues[key] = parseFloat(computedStyle[key]) || 0;
                });
                
                const animateFrame = (currentTime) => {
                    const elapsed = currentTime - startTime;
                    const progress = Math.min(elapsed / duration, 1);
                    
                    // Apply easing
                    let easedProgress = progress;
                    if (easing === 'ease-in-out') {
                        easedProgress = progress < 0.5 ? 
                            2 * progress * progress : 
                            1 - Math.pow(-2 * progress + 2, 2) / 2;
                    } else if (easing === 'ease-in') {
                        easedProgress = progress * progress;
                    } else if (easing === 'ease-out') {
                        easedProgress = 1 - (1 - progress) * (1 - progress);
                    }
                    
                    // Update properties
                    Object.entries(properties).forEach(([key, targetValue]) => {
                        const startValue = startValues[key];
                        const currentValue = startValue + (targetValue - startValue) * easedProgress;
                        
                        if (key === 'opacity') {
                            element.style[key] = currentValue;
                        } else if (key.includes('color')) {
                            element.style[key] = `rgba(${currentValue})`;
                        } else {
                            element.style[key] = `${currentValue}px`;
                        }
                    });
                    
                    if (progress < 1) {
                        requestAnimationFrame(animateFrame);
                    } else {
                        resolve();
                    }
                };
                
                requestAnimationFrame(animateFrame);
            });
        },
        
        // Pulse animation
        pulse: (element, scale = 1.1, duration = 300) => {
            return Animation.animate(element, {
                transform: `scale(${scale})`
            }, duration / 2).then(() => {
                return Animation.animate(element, {
                    transform: 'scale(1)'
                }, duration / 2);
            });
        },
        
        // Shake animation
        shake: (element, intensity = 5, duration = 300) => {
            const keyframes = [
                { transform: 'translateX(0)' },
                { transform: `translateX(-${intensity}px)` },
                { transform: `translateX(${intensity}px)` },
                { transform: `translateX(-${intensity}px)` },
                { transform: `translateX(${intensity}px)` },
                { transform: 'translateX(0)' }
            ];
            
            return element.animate(keyframes, {
                duration: duration,
                iterations: 1
            }).finished;
        }
    };
    
    // Public API
    return {
        DOM,
        String: StringUtils,
        Array: ArrayUtils,
        Object: ObjectUtils,
        Date: DateUtils,
        Storage,
        Validation,
        Animation,
        
        // Common utility functions
        debounce: (func, wait) => {
            let timeout;
            return function executedFunction(...args) {
                const later = () => {
                    clearTimeout(timeout);
                    func(...args);
                };
                clearTimeout(timeout);
                timeout = setTimeout(later, wait);
            };
        },
        
        throttle: (func, limit) => {
            let inThrottle;
            return function executedFunction(...args) {
                if (!inThrottle) {
                    func(...args);
                    inThrottle = true;
                    setTimeout(() => inThrottle = false, limit);
                }
            };
        },
        
        // Generate unique ID
        generateId: (prefix = 'id') => {
            return `${prefix}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
        },
        
        // Check if running on mobile
        isMobile: () => {
            return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
        },
        
        // Check if running on touch device
        isTouchDevice: () => {
            return 'ontouchstart' in window || navigator.maxTouchPoints > 0;
        },
        
        // Copy text to clipboard
        copyToClipboard: (text) => {
            return new Promise((resolve, reject) => {
                if (navigator.clipboard && window.isSecureContext) {
                    navigator.clipboard.writeText(text)
                        .then(resolve)
                        .catch(reject);
                } else {
                    // Fallback for older browsers
                    const textArea = document.createElement('textarea');
                    textArea.value = text;
                    textArea.style.position = 'fixed';
                    textArea.style.left = '-999999px';
                    textArea.style.top = '-999999px';
                    document.body.appendChild(textArea);
                    textArea.focus();
                    textArea.select();
                    
                    try {
                        document.execCommand('copy');
                        resolve();
                    } catch (error) {
                        reject(error);
                    } finally {
                        textArea.remove();
                    }
                }
            });
        }
    };
})();

// Make Utils available globally
window.Utils = Utils;

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Utils;
}