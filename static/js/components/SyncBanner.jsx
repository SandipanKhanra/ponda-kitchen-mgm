// =============================================================================
// SyncBanner Component (Live Connection Notification Banner)
// =============================================================================

window.KitchenComponents = window.KitchenComponents || {};

window.KitchenComponents.SyncBanner = (() => {
  const { React } = window;

  function SyncBanner({ syncStatus }) {
    const isLocal = syncStatus.mode === 'local_excel';

    if (!isLocal) return null;

    return (
      <section
        id="connectionBanner"
        className="info-banner"
        style={{
          display: 'flex',
          backgroundColor: 'var(--warning-bg)',
          borderColor: '#fde68a',
          color: '#92400e'
        }}
      >
        <div className="banner-content">
          <svg className="banner-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <polyline points="12 6 12 12 16 14" />
          </svg>
          <div id="bannerText">
            <span>
              <strong>Local Excel Mode:</strong> Synchronized with local database.xlsx file.
            </span>
          </div>
        </div>
      </section>
    );
  }

  return React.memo ? React.memo(SyncBanner) : SyncBanner;
})();

window.KitchenComponents.SyncBanner.SyncBanner = window.KitchenComponents.SyncBanner;

