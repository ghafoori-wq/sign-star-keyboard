// StarSign Keyboard - PWA Module
// Handles Progressive Web App functionality

const PWAModule = (function() {
    'use strict';
    
    // PWA state
    let state = {
        deferredPrompt: null,
        isInstalled: false,
        isStandalone: window.matchMedia('(display-mode: standalone)').matches || 
                     window.navigator.standalone ||
                     document.referrer.includes('android-app://'),
        online: navigator.onLine
    };
    
    // Initialize PWA module
    function init() {
        console.log('PWA module initializing...');
        
        // Check if already installed
        checkInstallation();
        
        // Set up install prompt handling
        setupInstallPrompt();
        
        // Set up online/offline detection
        setupConnectivityDetection();
        
        // Update UI based on installation state
        updateInstallUI();
        
        console.log('PWA module ready. Standalone:', state.isStandalone, 'Online:', state.online);
    }
    
    // Check if app is already installed
    function checkInstallation() {
        // Check various installation indicators
        if (state.isStandalone) {
            state.isInstalled = true;
            console.log('App is running in standalone mode (installed)');
        }
        
        // Check for display mode
        if (window.matchMedia('(display-mode: standalone)').matches) {
            state.isInstalled = true;
        }
        
        // Check iOS standalone mode
        if (window.navigator.standalone === true) {
            state.isInstalled = true;
        }
    }
    
    // Set up install prompt handling
    function setupInstallPrompt() {
        // Listen for beforeinstallprompt event
        window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
        
        // Listen for appinstalled event
        window.addEventListener('appinstalled', handleAppInstalled);
    }
    
    // Handle beforeinstallprompt event
    function handleBeforeInstallPrompt(event) {
        console.log('beforeinstallprompt event fired');
        
        // Prevent Chrome 67 and earlier from automatically showing the prompt
        event.preventDefault();
        
        // Store the event for later use
        state.deferredPrompt = event;
        
        // Update UI to show install button
        updateInstallUI();
    }
    
    // Handle appinstalled event
    function handleAppInstalled(event) {
        console.log('App installed successfully');
        
        state.isInstalled = true;
        state.deferredPrompt = null;
        
        // Update UI
        updateInstallUI();
        
        // Show confirmation message
        showInstallConfirmation();
        
        // Analytics/logging could go here
        logInstallEvent();
    }
    
    // Set up connectivity detection
    function setupConnectivityDetection() {
        window.addEventListener('online', handleOnline);
        window.addEventListener('offline', handleOffline);
        
        // Initial status check
        updateConnectivityUI();
    }
    
    // Handle online event
    function handleOnline() {
        console.log('Device is online');
        state.online = true;
        updateConnectivityUI();
        showOnlineNotification();
    }
    
    // Handle offline event
    function handleOffline() {
        console.log('Device is offline');
        state.online = false;
        updateConnectivityUI();
        showOfflineNotification();
    }
    
    // Show install prompt
    function showInstallPrompt() {
        if (!state.deferredPrompt) {
            console.log('No install prompt available');
            showNoInstallPromptMessage();
            return;
        }
        
        console.log('Showing install prompt');
        
        // Show the install prompt
        state.deferredPrompt.prompt();
        
        // Wait for the user to respond to the prompt
        state.deferredPrompt.userChoice.then((choiceResult) => {
            console.log('User choice:', choiceResult.outcome);
            
            if (choiceResult.outcome === 'accepted') {
                console.log('User accepted the install prompt');
                state.isInstalled = true;
                showInstallSuccessMessage();
            } else {
                console.log('User dismissed the install prompt');
                showInstallDismissedMessage();
            }
            
            // Clear the deferredPrompt variable
            state.deferredPrompt = null;
            
            // Update UI
            updateInstallUI();
        });
    }
    
    // Update install button UI
    function updateInstallUI() {
        const installBtn = document.getElementById('install-btn');
        if (!installBtn) return;
        
        if (state.isInstalled) {
            // App is already installed
            installBtn.style.display = 'none';
        } else if (state.deferredPrompt) {
            // Install prompt is available
            installBtn.style.display = 'flex';
            installBtn.innerHTML = `
                <span class="btn-icon">📱</span>
                <span class="btn-text">Install StarSign App</span>
            `;
            
            // Update click handler
            installBtn.onclick = showInstallPrompt;
        } else {
            // Install prompt not available (may be unsupported browser)
            installBtn.style.display = 'none';
        }
    }
    
    // Update connectivity UI
    function updateConnectivityUI() {
        const statusItem = document.querySelector('.status-text');
        if (!statusItem) return;
        
        if (state.online) {
            statusItem.textContent = 'Online';
            statusItem.style.color = 'var(--color-primary)';
        } else {
            statusItem.textContent = 'Offline';
            statusItem.style.color = 'var(--color-text-muted)';
        }
    }
    
    // Show install confirmation
    function showInstallConfirmation() {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = 'pwa-notification install-success';
        notification.innerHTML = `
            <div class="notification-content">
                <span class="notification-icon">🎉</span>
                <div class="notification-text">
                    <strong>StarSign Keyboard Installed!</strong>
                    <p>You can now use the app offline.</p>
                </div>
                <button class="notification-close" aria-label="Close notification">×</button>
            </div>
        `;
        
        // Add to page
        document.body.appendChild(notification);
        
        // Add styles
        const styles = `
            .pwa-notification {
                position: fixed;
                top: 20px;
                right: 20px;
                background: linear-gradient(135deg, 
                    rgba(10, 14, 26, 0.95) 0%,
                    rgba(19, 24, 40, 0.95) 100%);
                backdrop-filter: blur(10px);
                border: 1px solid var(--color-primary);
                border-radius: var(--radius-md);
                padding: var(--spacing-sm);
                box-shadow: var(--shadow-lg), var(--glow-primary);
                z-index: 1000;
                animation: slideIn 0.3s ease-out;
                max-width: 300px;
            }
            
            .notification-content {
                display: flex;
                align-items: center;
                gap: var(--spacing-sm);
            }
            
            .notification-icon {
                font-size: 1.5rem;
            }
            
            .notification-text {
                flex: 1;
            }
            
            .notification-text strong {
                display: block;
                color: var(--color-primary);
                margin-bottom: 2px;
            }
            
            .notification-text p {
                font-size: 0.9rem;
                color: var(--color-text-secondary);
                margin: 0;
            }
            
            .notification-close {
                background: transparent;
                border: none;
                color: var(--color-text);
                font-size: 1.5rem;
                cursor: pointer;
                padding: 0;
                width: 24px;
                height: 24px;
                display: flex;
                align-items: center;
                justify-content: center;
                border-radius: 50%;
                transition: all var(--transition-fast);
            }
            
            .notification-close:hover {
                background: rgba(255, 255, 255, 0.1);
            }
            
            @keyframes slideIn {
                from {
                    transform: translateX(100%);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
        `;
        
        // Add styles if not already present
        if (!document.querySelector('#pwa-notification-styles')) {
            const styleSheet = document.createElement('style');
            styleSheet.id = 'pwa-notification-styles';
            styleSheet.textContent = styles;
            document.head.appendChild(styleSheet);
        }
        
        // Add close button functionality
        const closeBtn = notification.querySelector('.notification-close');
        closeBtn.addEventListener('click', () => {
            notification.style.animation = 'slideOut 0.3s ease-in forwards';
            
            // Add slideOut animation
            const slideOutStyle = document.createElement('style');
            slideOutStyle.textContent = `
                @keyframes slideOut {
                    from {
                        transform: translateX(0);
                        opacity: 1;
                    }
                    to {
                        transform: translateX(100%);
                        opacity: 0;
                    }
                }
            `;
            document.head.appendChild(slideOutStyle);
            
            setTimeout(() => {
                notification.remove();
                slideOutStyle.remove();
            }, 300);
        });
        
        // Auto-remove after 5 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                notification.style.animation = 'slideOut 0.3s ease-in forwards';
                setTimeout(() => notification.remove(), 300);
            }
        }, 5000);
    }
    
    // Show online notification
    function showOnlineNotification() {
        console.log('Showing online notification');
        // Could implement a subtle notification here
    }
    
    // Show offline notification
    function showOfflineNotification() {
        console.log('Showing offline notification');
        
        // Update app to show offline capabilities
        const translationArea = document.querySelector('.translation-area');
        if (translationArea) {
            translationArea.setAttribute('data-offline', 'true');
        }
        
        // Show offline indicator
        const statusItem = document.querySelector('.status-text');
        if (statusItem) {
            statusItem.innerHTML = '<span class="offline-indicator">●</span> Offline';
        }
    }
    
    // Show no install prompt message
    function showNoInstallPromptMessage() {
        alert('Installation is not supported in this browser, or the app is already installed.');
    }
    
    // Show install success message
    function showInstallSuccessMessage() {
        // Handled by appinstalled event
    }
    
    // Show install dismissed message
    function showInstallDismissedMessage() {
        console.log('Install prompt was dismissed by user');
        // Could show a less intrusive message here
    }
    
    // Log install event (placeholder for analytics)
    function logInstallEvent() {
        console.log('Logging install event for analytics');
        // In a real app, this would send to analytics service
    }
    
    // Check storage usage
    function checkStorageUsage() {
        if ('storage' in navigator && 'estimate' in navigator.storage) {
            navigator.storage.estimate().then(estimate => {
                console.log('Storage usage:', 
                    Math.round(estimate.usage / 1024 / 1024), 'MB used of', 
                    Math.round(estimate.quota / 1024 / 1024), 'MB available');
            });
        }
    }
    
    // Clear app cache
    function clearCache() {
        if ('caches' in window) {
            caches.keys().then(cacheNames => {
                return Promise.all(
                    cacheNames.map(cacheName => {
                        console.log('Deleting cache:', cacheName);
                        return caches.delete(cacheName);
                    })
                );
            }).then(() => {
                console.log('All caches cleared');
                alert('App cache cleared successfully.');
            }).catch(error => {
                console.error('Error clearing cache:', error);
                alert('Error clearing cache.');
            });
        }
    }
    
    // Check for updates
    function checkForUpdates() {
        if ('serviceWorker' in navigator) {
            navigator.serviceWorker.ready.then(registration => {
                registration.update().then(() => {
                    console.log('Service worker update check complete');
                });
            });
        }
    }
    
    // Public API
    return {
        init: init,
        showInstallPrompt: showInstallPrompt,
        checkStorageUsage: checkStorageUsage,
        clearCache: clearCache,
        checkForUpdates: checkForUpdates,
        isInstalled: () => state.isInstalled,
        isOnline: () => state.online,
        getState: () => ({ ...state })
    };
})();

// Initialize PWA module when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    PWAModule.init();
});

// Make install function available globally for install button
window.installStarSignApp = PWAModule.showInstallPrompt;

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = PWAModule;
}