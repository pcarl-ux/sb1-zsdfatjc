import React from 'react';
import { Outlet } from 'react-router-dom';
import { Header } from './Header';
import { Footer } from './Footer';
import { ChatBotTrigger } from '../chatbot/ChatBotTrigger';

export const PublicLayout: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Construction Banner */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-amber-500 text-white py-2 overflow-hidden">
        <div className="animate-marquee whitespace-nowrap">
          <span className="text-sm font-medium mx-4">
            🚧 Construction ongoing.... Coming soon... 🚧
          </span>
          <span className="text-sm font-medium mx-4">
            🚧 Construction ongoing.... Coming soon... 🚧
          </span>
          <span className="text-sm font-medium mx-4">
            🚧 Construction ongoing.... Coming soon... 🚧
          </span>
          <span className="text-sm font-medium mx-4">
            🚧 Construction ongoing.... Coming soon... 🚧
          </span>
          <span className="text-sm font-medium mx-4">
            🚧 Construction ongoing.... Coming soon... 🚧
          </span>
        </div>
      </div>

      {/* Adjust header position to account for banner */}
      <div className="pt-10">
        <Header />
      </div>
      <main>
        <Outlet />
      </main>
      <Footer />
      <ChatBotTrigger />
    </div>
  );
};
