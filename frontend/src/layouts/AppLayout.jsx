import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from '../components/layout/Sidebar.jsx';
import { Header } from '../components/layout/Header.jsx';
import { ToastContainer } from '../components/ui/ToastContainer.jsx';

export function AppLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-dvh bg-app-main text-app-primary flex">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex-1 flex flex-col min-w-0 lg:pl-[264px]">
        <Header onMenuClick={() => setSidebarOpen(true)} />

        <main className="flex-1 w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          <Outlet />
        </main>

        <footer className="border-t border-app px-4 sm:px-6 lg:px-8 py-4 mt-auto">
          <div className="max-w-[1280px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-app-muted">
            <span>StudyMate AI — Study smarter. Understand deeper. Achieve more.</span>
            <span>Powered by Google Gemini API</span>
          </div>
        </footer>
      </div>

      <ToastContainer />
    </div>
  );
}
