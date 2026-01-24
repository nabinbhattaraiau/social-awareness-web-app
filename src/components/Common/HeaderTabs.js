import React from 'react';
import '../../styles/CardPatterns.css';

function HeaderTabs({ tabs = [], activeTab, onTabChange = () => {}, actions = [] }) {
  return (
    <div className="header-tabs">
      <div className="header-tabs__tabs" role="tablist" aria-label="Section navigation">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            className={`header-tabs__tab ${activeTab === tab.id ? 'header-tabs__tab--active' : ''}`}
            onClick={() => onTabChange(tab.id)}
            role="tab"
            aria-selected={activeTab === tab.id}
          >
            {tab.label}
          </button>
        ))}
      </div>
      {actions && actions.length > 0 && (
        <div className="header-tabs__actions">
          {actions.map((action) => (
            <button
              key={action.label}
              type="button"
              className="header-tabs__action-btn"
              onClick={action.onClick}
            >
              {action.icon && <span aria-hidden="true">{action.icon}</span>}
              <span>{action.label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default HeaderTabs;
