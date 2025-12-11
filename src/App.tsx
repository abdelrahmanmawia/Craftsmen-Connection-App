import { useState } from 'react';
import { Home } from './components/Home';
import { CraftsmanProfile } from './components/CraftsmanProfile';
import { BookingFlow } from './components/BookingFlow';
import { PostProblem } from './components/PostProblem';
import { MatchedCraftsmen } from './components/MatchedCraftsmen';
import { LandingPage } from './components/LandingPage';

export type Craftsman = {
  id: string;
  name: string;
  category: string;
  rating: number;
  reviewCount: number;
  hourlyRate: number;
  photo: string;
  distance: number;
  bio: string;
  skills: string[];
  availability: string;
  completedJobs: number;
};

export type JobRequest = {
  problem: string;
  category: string;
  location: string;
  urgency: 'low' | 'medium' | 'high';
  budget: string;
};

export default function App() {
  const [view, setView] = useState<'landing' | 'browse' | 'post' | 'matches' | 'profile' | 'booking'>('landing');
  const [selectedCraftsman, setSelectedCraftsman] = useState<Craftsman | null>(null);
  const [jobRequest, setJobRequest] = useState<JobRequest | null>(null);

  const handleBrowseMode = () => {
    setView('browse');
  };

  const handlePostMode = () => {
    setView('post');
  };

  const handleJobSubmit = (request: JobRequest) => {
    setJobRequest(request);
    setView('matches');
  };

  const handleSelectCraftsman = (craftsman: Craftsman) => {
    setSelectedCraftsman(craftsman);
    setView('profile');
  };

  const handleStartBooking = (craftsman: Craftsman) => {
    setSelectedCraftsman(craftsman);
    setView('booking');
  };

  const handleBackToBrowse = () => {
    setView('browse');
    setSelectedCraftsman(null);
  };

  const handleBackToMatches = () => {
    setView('matches');
    setSelectedCraftsman(null);
  };

  const handleBackToProfile = () => {
    setView('profile');
  };

  const handleBackToPost = () => {
    setView('post');
    setJobRequest(null);
    setSelectedCraftsman(null);
  };

  const handleBackToLanding = () => {
    setView('landing');
    setJobRequest(null);
    setSelectedCraftsman(null);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {view === 'landing' && (
        <LandingPage 
          onBrowse={handleBrowseMode}
          onPostProblem={handlePostMode}
        />
      )}
      {view === 'browse' && (
        <Home 
          onSelectCraftsman={handleSelectCraftsman}
          onBack={handleBackToLanding}
        />
      )}
      {view === 'post' && (
        <PostProblem 
          onSubmit={handleJobSubmit}
          onBack={handleBackToLanding}
        />
      )}
      {view === 'matches' && jobRequest && (
        <MatchedCraftsmen 
          jobRequest={jobRequest}
          onSelectCraftsman={handleSelectCraftsman}
          onBack={handleBackToPost}
        />
      )}
      {view === 'profile' && selectedCraftsman && (
        <CraftsmanProfile 
          craftsman={selectedCraftsman}
          onBack={view === 'matches' ? handleBackToMatches : handleBackToBrowse}
          onBookNow={handleStartBooking}
        />
      )}
      {view === 'booking' && selectedCraftsman && (
        <BookingFlow 
          craftsman={selectedCraftsman}
          jobRequest={jobRequest}
          onBack={handleBackToProfile}
          onComplete={handleBackToLanding}
        />
      )}
    </div>
  );
}