import { useCallback, useMemo, useState } from 'react';
import { Sparkles } from 'lucide-react';
import { projectsData } from './data/projects';
import { useWindowManager } from './hooks/useWindowManager';
import { useCardSpotlight } from './hooks/useCardSpotlight';
import { LabCanvas } from './components/scene/LabCanvas';
import { Dock } from './components/shell/Dock';
import { WindowFrame } from './components/shell/WindowFrame';
import { ProfileView } from './components/views/ProfileView';
import { ProjectsView } from './components/views/ProjectsView';
import { ProjectCaseView } from './components/views/ProjectCaseView';
import { TechStackView } from './components/views/TechStackView';
import { AboutView } from './components/views/AboutView';
import { AssistantView } from './components/views/AssistantView';

export function App() {
  const {
    activeModule,
    activeProjectId,
    maximized,
    isWindowOpen,
    openModule,
    openProject,
    closeProject,
    toggleMaximize,
    closeAll,
  } = useWindowManager();

  const [resetSignal, setResetSignal] = useState(0);

  useCardSpotlight(isWindowOpen);

  const handleReturnToLab = useCallback(() => {
    closeAll();
    setResetSignal((n) => n + 1);
  }, [closeAll]);

  const selectedProject = useMemo(
    () => projectsData.find((p) => p.id === activeProjectId) ?? null,
    [activeProjectId]
  );

  const renderContent = () => {
    switch (activeModule) {
      case 'profile':
        return <ProfileView onOpenModule={openModule} />;
      case 'projects':
        return selectedProject ? (
          <ProjectCaseView project={selectedProject} onBack={closeProject} />
        ) : (
          <ProjectsView onOpenProject={openProject} />
        );
      case 'tech-stack':
        return <TechStackView />;
      case 'about':
        return <AboutView onOpenModule={openModule} />;
      case 'assistant':
        return <AssistantView onOpenModule={openModule} onOpenProject={openProject} />;
      default:
        return null;
    }
  };

  return (
    <main className="relative h-screen w-screen overflow-hidden bg-[#0b0f13]">
      <LabCanvas paused={isWindowOpen} resetSignal={resetSignal} onSelectModule={openModule} />

      {/* Floating Ask AI shortcut while exploring the 3D lab */}
      {!isWindowOpen && (
        <button
          type="button"
          onClick={() => openModule('assistant')}
          className="fixed top-4 right-4 z-30 inline-flex items-center gap-2 rounded-full border border-[#7fc8d6]/45 bg-[#0e151a]/88 px-4 py-2 font-mono text-xs font-semibold tracking-[0.06em] text-[#e6f6fa] shadow-[0_12px_32px_rgba(0,0,0,0.45)] backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-[#7fc8d6]/80 hover:bg-[#132028]"
        >
          <Sparkles className="h-3.5 w-3.5 text-[#7fc8d6]" />
          <span>Ask Zahra&apos;s AI</span>
        </button>
      )}

      {activeModule && (
        <WindowFrame
          activeModule={activeModule}
          maximized={maximized}
          scrollKey={`${activeModule}:${activeProjectId ?? ''}`}
          onSelectModule={openModule}
          onToggleMaximize={toggleMaximize}
          onClose={closeAll}
        >
          {renderContent()}
        </WindowFrame>
      )}

      <Dock activeModule={activeModule} onSelect={openModule} onReturnToLab={handleReturnToLab} />
    </main>
  );
}

export default App;
