import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Grace from './pages/Grace';
import Trial from './pages/Trial';
import Premium from './pages/Premium';
import Subscribe from './pages/Subscribe';
import Education from './pages/education/Education';
import BuildingTrust from './pages/education/BuildingTrust';
import SelfLove from './pages/education/SelfLove';
import DatingTips from './pages/education/DatingTips';
import RelationshipGoals from './pages/education/RelationshipGoals';
import HealingFromPast from './pages/education/HealingFromPast';
import CommunicationSkills from './pages/education/CommunicationSkills';
import ConflictResolution from './pages/education/ConflictResolution';
import EmotionalIntelligence from './pages/education/EmotionalIntelligence';
import SettingBoundaries from './pages/education/SettingBoundaries';
import BuildingConfidence from './pages/education/BuildingConfidence';
import CreativeDateIdeas from './pages/education/CreativeDateIdeas';
import ConversationStarters from './pages/education/ConversationStarters';
import DatingAppProfile from './pages/education/DatingAppProfile';
import FirstDateSuccess from './pages/education/FirstDateSuccess';
import LongDistanceTips from './pages/education/LongDistanceTips';
import RedFlagsGreenFlags from './pages/education/RedFlagsGreenFlags';
import RelationshipChecklist from './pages/education/RelationshipChecklist';
import RelationshipsThrive from './pages/education/RelationshipsThrive';
import NeurochemistryOfLove from './pages/education/NeurochemistryOfLove';
import AttachmentTheory from './pages/education/AttachmentTheory';

import Navbar from './components/Navbar';
import './App.css';

function App() {
  return (
    <Router
      future={{
        v7_startTransition: true,
        v7_relativeSplatPath: true,
      }}
    >
      <div className="App">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          {/* Assessment functionality has been removed */}
          
          {/* Other Routes */}
          <Route path="/grace" element={<Grace />} />
          <Route path="/trial" element={<Trial />} />
          <Route path="/premium" element={<Premium />} />
          <Route path="/subscribe" element={<Subscribe />} />
          
          {/* Education Routes */}
          <Route path="/education" element={<Education />} />
          <Route path="/education/building-trust" element={<BuildingTrust />} />
          <Route path="/education/self-love" element={<SelfLove />} />
          <Route path="/education/dating-tips" element={<DatingTips />} />
          <Route path="/education/relationship-goals" element={<RelationshipGoals />} />
          <Route path="/education/healing-from-past" element={<HealingFromPast />} />
          <Route path="/education/communication-skills" element={<CommunicationSkills />} />
          <Route path="/education/conflict-resolution" element={<ConflictResolution />} />
          <Route path="/education/emotional-intelligence" element={<EmotionalIntelligence />} />
          <Route path="/education/setting-boundaries" element={<SettingBoundaries />} />
          <Route path="/education/building-confidence" element={<BuildingConfidence />} />
          <Route path="/education/creative-date-ideas" element={<CreativeDateIdeas />} />
          <Route path="/education/conversation-starters" element={<ConversationStarters />} />
          <Route path="/education/dating-app-profile" element={<DatingAppProfile />} />
          <Route path="/education/first-date-success" element={<FirstDateSuccess />} />
          <Route path="/education/long-distance-tips" element={<LongDistanceTips />} />
          <Route path="/education/red-flags-green-flags" element={<RedFlagsGreenFlags />} />
          <Route path="/education/relationship-checklist" element={<RelationshipChecklist />} />
          <Route path="/education/relationships-thrive" element={<RelationshipsThrive />} />
          <Route path="/education/neurochemistry-of-love" element={<NeurochemistryOfLove />} />
          <Route path="/education/attachment-theory" element={<AttachmentTheory />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
