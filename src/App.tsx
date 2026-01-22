import { useState } from 'react';
import { LandingPage } from './components/LandingPage';
import { Login } from './components/Login';
import { MainLayout } from './components/MainLayout';
import { Dashboard } from './components/Dashboard';
import { OrganizationDashboard } from './components/OrganizationDashboard';
import { ReviewInbox } from './components/ReviewInbox';
import { Templates } from './components/Templates';
import { Planos } from './components/Planos';
import { DocumentCenter } from './components/DocumentCenter';
import { QualityProtocolsModule } from './components/QualityProtocolsModule';
import { ProjectsList } from './components/ProjectsList';
import { ProjectDetail } from './components/ProjectDetail';
import { MilestonesControl } from './components/MilestonesControl';
import { MilestoneDetail } from './components/MilestoneDetail';
import { PreProjectModule } from './components/PreProjectModule';
import { VisitsList } from './components/VisitsList';
import { VisitDetail } from './components/VisitDetail';
import { ObservationsList } from './components/ObservationsList';
import { ObservationDetail } from './components/ObservationDetail';
import { DocumentsList } from './components/DocumentsList';
import { RDIList } from './components/RDIList';
import { RDIDetail } from './components/RDIDetail';
import { QualityList } from './components/QualityList';
import { PaymentStatesList } from './components/PaymentStatesList';
import { ChangesList } from './components/ChangesList';
import { SettingsPanel } from './components/SettingsPanel';
import { Reports } from './components/Reports';
import { Users } from './components/Users';
import { Audit } from './components/Audit';
import { mockUser } from './data/mockData';

type View = 
  | 'org-dashboard'
  | 'review-inbox'
  | 'templates'
  | 'planos'
  | 'documents'
  | 'quality'
  | 'planning'
  | 'closure'
  | 'dashboard' 
  | 'projects' 
  | 'project-detail'
  | 'pre-project'
  | 'milestones'
  | 'milestone-detail'
  | 'visits' 
  | 'visit-detail'
  | 'observations'
  | 'observation-detail'
  | 'rdi'
  | 'rdi-detail'
  | 'payment-states'
  | 'changes'
  | 'reports'
  | 'users'
  | 'audit'
  | 'settings';

export default function App() {
  const [showLogin, setShowLogin] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentView, setCurrentView] = useState<View>('org-dashboard');
  const [selectedProject, setSelectedProject] = useState<string | null>(null);
  const [selectedItem, setSelectedItem] = useState<string | null>(null);
  const [user] = useState(mockUser);

  const handleNavigate = (view: View, projectId?: string, itemId?: string) => {
    setCurrentView(view);
    if (projectId) setSelectedProject(projectId);
    if (itemId) setSelectedItem(itemId);
  };

  const renderView = () => {
    switch (currentView) {
      case 'org-dashboard':
        return <OrganizationDashboard onNavigate={handleNavigate} />;
      case 'review-inbox':
        return <ReviewInbox onNavigate={handleNavigate} />;
      case 'templates':
        return <Templates />;
      case 'planos':
        return <Planos />;
      case 'documents':
        return <DocumentCenter />;
      case 'quality':
        return <QualityProtocolsModule />;
      case 'planning':
        return <Dashboard onNavigate={handleNavigate} />;
      case 'closure':
        return <Dashboard onNavigate={handleNavigate} />;
      case 'dashboard':
        return <Dashboard onNavigate={handleNavigate} />;
      case 'projects':
        return <ProjectsList onNavigate={handleNavigate} />;
      case 'project-detail':
        return <ProjectDetail projectId={selectedProject!} onNavigate={handleNavigate} />;
      case 'pre-project':
        return <PreProjectModule projectId={selectedProject!} onNavigate={handleNavigate} />;
      case 'milestones':
        return <MilestonesControl projectId={selectedProject || '1'} onNavigate={handleNavigate} />;
      case 'milestone-detail':
        return <MilestoneDetail milestoneId={selectedItem!} projectId={selectedProject || '1'} onNavigate={handleNavigate} />;
      case 'visits':
        return <VisitsList onNavigate={handleNavigate} />;
      case 'visit-detail':
        return <VisitDetail visitId={selectedItem!} onNavigate={handleNavigate} />;
      case 'observations':
        return <ObservationsList onNavigate={handleNavigate} />;
      case 'observation-detail':
        return <ObservationDetail observationId={selectedItem!} onNavigate={handleNavigate} />;
      case 'rdi':
        return <RDIList onNavigate={handleNavigate} />;
      case 'rdi-detail':
        return <RDIDetail rdiId={selectedItem!} onNavigate={handleNavigate} />;
      case 'payment-states':
        return <PaymentStatesList />;
      case 'changes':
        return <ChangesList />;
      case 'reports':
        return <Reports />;
      case 'users':
        return <Users />;
      case 'audit':
        return <Audit onNavigate={handleNavigate} />;
      case 'settings':
        return <SettingsPanel />;
      default:
        return <OrganizationDashboard onNavigate={handleNavigate} />;
    }
  };

  // Landing page
  if (!showLogin && !isLoggedIn) {
    return <LandingPage onNavigateToLogin={() => setShowLogin(true)} />;
  }

  // Login
  if (showLogin && !isLoggedIn) {
    return (
      <Login 
        onLogin={() => {
          setIsLoggedIn(true);
          setShowLogin(false);
        }} 
      />
    );
  }

  // Aplicación principal
  return (
    <MainLayout 
      currentView={currentView} 
      onNavigate={handleNavigate}
      user={user}
    >
      {renderView()}
    </MainLayout>
  );
}