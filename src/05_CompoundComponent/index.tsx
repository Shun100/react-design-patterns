import type { TabId } from "./types/types"
import Tabs from "./components/Tabs";
import TabList from "./components/TabList";
import Tab from "./components/Tab";
import TabPanel from "./components/TabPanel";

/**
 * `Tabs`コンポーネントに`TabList`, `Tab`, `TabPanel`をプロパティとして追加する。
 * これによって、TabCompound.TabListのように、すべて同一のオブジェクトとして記述できる。
 * （ちょっと見栄えが良くなるくらいで、あんまり意味ない？）
 */
const TabsCompound = Object.assign(Tabs, { TabList, Tab, TabPanel });

function TabsExample() {
  const handleTabChange = (tabId: TabId) => console.log('Active tab:', tabId);

  return (
    <TabsCompound
      defaultTab="tab1"
      onChange={handleTabChange}
    >
      <TabsCompound.TabList>
        <TabsCompound.Tab id="tab1">
          タブ1
        </TabsCompound.Tab>

        <TabsCompound.Tab id="tab2">
          タブ2
        </TabsCompound.Tab>

        <TabsCompound.Tab id="tab3">
          タブ3
        </TabsCompound.Tab>

        <TabsCompound.Tab id="tab4" disabled>
          無効なタブ
        </TabsCompound.Tab>
      </TabsCompound.TabList>

      <TabsCompound.TabPanel id="tab1">
        <h2>タブ1の内容</h2>
        <p>これはタブ1のコンテンツです。</p>
      </TabsCompound.TabPanel>

      <TabsCompound.TabPanel id="tab2">
        <h2>タブ2の内容</h2>
        <p>これはタブ2のコンテンツです。</p>
      </TabsCompound.TabPanel>

      <TabsCompound.TabPanel id="tab3">
        <h2>タブ3の内容</h2>
        <p>これはタブ3のコンテンツです。</p>
      </TabsCompound.TabPanel>

      <TabsCompound.TabPanel id="tab4">
        <h2>タブ4の内容</h2>
        <p>このコンテンツは表示されません。</p>
      </TabsCompound.TabPanel>
    </TabsCompound>
  );
}

export default TabsExample;