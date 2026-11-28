// =============================================================================
// Navigation Component (Main 5-Tab Bar)
// =============================================================================

window.KitchenComponents = window.KitchenComponents || {};

window.KitchenComponents.Navigation = (() => {
  const { React } = window;

  const TABS = [
    {
      id: 'transactions',
      label: 'Orders & Sponsors',
      icon: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14 2 14 8 20 8" />
          <line x1="16" y1="13" x2="8" y2="13" />
          <line x1="16" y1="17" x2="8" y2="17" />
        </svg>
      )
    },
    {
      id: 'vendors',
      label: 'Vendor Management',
      icon: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
          <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
        </svg>
      )
    },
    {
      id: 'cooks',
      label: 'Cook Management & Payroll',
      icon: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      )
    },
    {
      id: 'analytics',
      label: 'Donation Analytics',
      icon: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M21.21 15.89A10 10 0 1 1 8 2.83" />
          <path d="M22 12A10 10 0 0 0 12 2v10z" />
        </svg>
      )
    },
    {
      id: 'policy',
      label: 'Kitchen Policy & Rules',
      icon: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
          <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
          <line x1="9" y1="7" x2="15" y2="7" />
          <line x1="9" y1="11" x2="13" y2="11" />
        </svg>
      )
    }
  ];

  // Short labels for mobile bottom bar
  const MOBILE_LABELS = {
    transactions: 'Orders',
    vendors: 'Vendors',
    cooks: 'Cooks',
    analytics: 'Analytics',
    policy: 'Policy'
  };

  function Navigation({ activePage, onSelectPage, isNavPending = false }) {
    const mobileBottomNav = (
      <nav
        className="mobile-bottom-nav"
        aria-label="Mobile Navigation"
        style={{
          opacity: isNavPending ? 0.85 : 1,
          transition: 'opacity 0.15s ease'
        }}
      >
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            className={`bottom-nav-btn ${activePage === tab.id ? 'active' : ''}`}
            onClick={() => onSelectPage(tab.id)}
            aria-label={tab.label}
          >
            <span className="bottom-nav-icon">{tab.icon}</span>
            <span className="bottom-nav-label">{MOBILE_LABELS[tab.id]}</span>
          </button>
        ))}
      </nav>
    );

    return (
      React.createElement(React.Fragment, null,
        // Desktop / tablet top nav bar
        <nav
          className="main-nav-bar desktop-nav"
          aria-label="Main Navigation"
          style={{
            opacity: isNavPending ? 0.8 : 1,
            transition: 'opacity 0.15s ease'
          }}
        >
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={`nav-tab-btn ${activePage === tab.id ? 'active' : ''}`}
              data-page={tab.id}
              onClick={() => onSelectPage(tab.id)}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </nav>,

        // Portal the mobile bottom nav to document.body so it escapes
        // the backdrop-filter containing block on .app-top-section
        window.ReactDOM.createPortal(mobileBottomNav, document.body)
      )
    );
  }

  return React.memo ? React.memo(Navigation) : Navigation;
})();

window.KitchenComponents.Navigation.Navigation = window.KitchenComponents.Navigation;

