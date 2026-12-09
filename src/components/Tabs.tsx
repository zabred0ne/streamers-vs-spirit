import { MAP_TABS, type MapId } from '../data/landingData';

interface TabsProps {
  activeTab: MapId;
  onChange: (tabId: MapId) => void;
  ariaLabel: string;
}

export function Tabs({ activeTab, onChange, ariaLabel }: TabsProps) {
  return (
    <div className="tabs" role="tablist" aria-label={ariaLabel}>
      {MAP_TABS.map((tab) => {
        const isActive = tab.id === activeTab;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            className={`tabs__item${isActive ? ' tabs__item--active' : ''}`}
            onClick={() => onChange(tab.id)}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}
