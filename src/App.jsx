import { Sidebar } from "./components/Sidebar";
import { Routes, Route } from 'react-router-dom';
import { UseStatePage } from './pages/hooks/UseStatePage';
import { UseEffectPage } from './pages/hooks/UseEffectPage';
import { UseRefPage } from './pages/hooks/UseRefPage';
import { UseCallbackPage } from './pages/hooks/UseCallbackPage';
import { ReactMemoPage } from './pages/hooks/ReactMemoPage';
import { UseMemoPage } from './pages/hooks/UseMemoPage';
import { UseContextPage } from './pages/hooks/UseContextPage';
import UserManagementApp from "./pages/UserManagementApp";
import { RouterPage } from "./pages/basics/RouterPage";
import { IntroductionPage } from "./pages/basics/IntroductionPage";
import { ControlledPage } from "./pages/concepts/ControlledPage";
import { KeysPage } from "./pages/concepts/KeysPage";
import { CustomHooksPage } from "./pages/concepts/CustomHooksPage";
import { LiftingStatePage } from "./pages/concepts/LiftingStatePage";
import { LazySuspensePage } from "./pages/concepts/LazySuspensePage";
import { HocPage } from "./pages/concepts/HocPage";
import { ReduxTestPage } from './pages/ReduxTestPage';
import { ResumePage } from './pages/ResumePage';
import { WorkLogPage } from './pages/WorkLogPage';

function App () {
  return (
    <div style={{ display: 'flex', fontFamily: 'sans-serif' }}>
      <Sidebar />
      <div style={{ flex: 1, padding: 32, background: '#fff', minHeight: '100vh' }}>
        <Routes>
          <Route path="/hooks/useState" element={<UseStatePage />} />
          <Route path="/hooks/useEffect" element={<UseEffectPage />} />
          <Route path="/hooks/useRef" element={<UseRefPage />} />
          <Route path="/hooks/useCallback" element={<UseCallbackPage />} />
          <Route path="/hooks/ReactMemo" element={<ReactMemoPage />} />
          <Route path="/hooks/useMemo" element={<UseMemoPage />} />
          <Route path="/hooks/useContext" element={<UseContextPage />} />
          <Route path="/basics" element={<IntroductionPage />} />
          <Route path="/basics/router" element={<RouterPage />} />
          <Route path="/concepts/controlled" element={<ControlledPage />} />
          <Route path="/concepts/keys" element={<KeysPage />} />
          <Route path="/concepts/custom-hooks" element={<CustomHooksPage />} />
          <Route path="/concepts/lifting-state" element={<LiftingStatePage />} />
          <Route path="/concepts/lazy-suspense" element={<LazySuspensePage />} />
          <Route path="/concepts/hoc" element={<HocPage />} />
          <Route path="/userManagementApp" element={<UserManagementApp />} />
          <Route path="/reduxTesting" element={<ReduxTestPage />} />
          <Route path="/resume" element={<ResumePage />} />
          <Route path="/work-log" element={<WorkLogPage />} />
        </Routes>
      </div>
    </div>
  )
}

export default App;
