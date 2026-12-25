import { useCallback, useMemo, useState } from 'react';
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
      default:
        return null;
    }
  };

  return (
    <main className="relative h-screen w-screen overflow-hidden bg-[#0b0f13]">
      <LabCanvas paused={isWindowOpen} resetSignal={resetSignal} onSelectModule={openModule} />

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
