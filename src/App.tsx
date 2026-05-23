import { useRef, useState, type ReactNode } from 'react';

import './App.css';

const Profile = () => {
  return <div>This is Aditya Raj</div>;
};

const Info = () => {
  return <div>I amd 25 years old</div>;
};
const Profession = () => {
  return <div>I am a softaware engineer</div>;
};

type Tabs = 'profile' | 'Info' | 'profession';

const tabs = {
  profile: <Profile />,
  Info: <Info />,
  profession: <Profession />,
} as Record<Tabs, ReactNode>;

function App() {
  const [currentTab, setCurrentTab] = useState<Tabs>('profile');
  const tabList = (Object.keys(tabs) as Tabs[]).map((i) => i);
  const tabRefs = useRef<HTMLDivElement[]>([]);

  const handleClick = (selectedTab: Tabs) => {
    setCurrentTab(selectedTab);
  };

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLDivElement>,
    selectedTab: Tabs
  ) => {
    const keyName = e.key;
    const indexOfSelectedTab = tabList.indexOf(selectedTab);
    const lenth = tabList.length;
    let indexedToBeSelected;

    if (keyName === 'ArrowRight') {
      indexedToBeSelected =
        indexOfSelectedTab === lenth - 1 ? 0 : indexOfSelectedTab + 1;
    }
    if (keyName === 'ArrowLeft') {
      indexedToBeSelected =
        indexOfSelectedTab === 0 ? lenth - 1 : indexOfSelectedTab - 1;
    }
    setCurrentTab(tabList[indexedToBeSelected]);
    tabRefs.current[indexedToBeSelected].focus();
  };

  return (
    <div>
      <div
        style={{
          display: 'flex',
          gap: '1rem',
          borderBottom: '1px solid black',
        }}
      >
        {tabList.map((item, ind) => {
          const isHighlight = item === currentTab;
          return (
            <div
              ref={(el) => {
                tabRefs.current[ind] = el;
              }}
              onClick={() => handleClick(item)}
              key={item}
              role="tab"
              tabIndex={isHighlight ? 0 : -1}
              onKeyDown={(e) => {
                handleKeyDown(e, item);
              }}
              style={{
                borderRight: '1px solid #0000001A',
                padding: '1rem',
                cursor: 'pointer',
                ...(isHighlight && {
                  backgroundColor: 'blue',
                  color: 'white',
                }),
              }}
            >
              {item}
            </div>
          );
        })}
      </div>

      {currentTab}
      <div role="tabpanel">{tabs[currentTab]}</div>
    </div>
  );
}

export default App;
