import React from "react";
import { useState, Suspense } from "react";
import Sidebar from "./components/Sidebar/Sidebar";
import Header from "./components/Header/Header";
import RightColumn from "./components/RightColumn/RightColumn";

// Lazy load projects
const WeatherDashboard = React.lazy(() => import("./projects/WeatherDashboard/WeatherDashboard"));
const MovieDatabase = React.lazy(() => import("./projects/MovieDatabase/MovieDatabase"));
const NewsReader = React.lazy(() => import("./projects/NewsReader/NewsReader"));
const RecipeFinder = React.lazy(() => import("./projects/RecipeFinder/RecipeFinder"));
const CurrencyConverter = React.lazy(() => import("./projects/CurrencyConverter/CurrencyConverter"));
const BookLibrary = React.lazy(() => import("./projects/BookLibrary/BookLibrary"));
const MusicPlayer = React.lazy(() => import("./projects/MusicPlayer/MusicPlayer"));
const TravelPlanner = React.lazy(() => import("./projects/TravelPlanner/TravelPlanner"));
const FitnessTracker = React.lazy(() => import("./projects/FitnessTracker/FitnessTracker"));
const QuizApp = React.lazy(() => import("./projects/QuizApp/QuizApp"));

function App() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const projects = [
    { name: "Weather Dashboard", component: <WeatherDashboard /> },
    { name: "Movie Database", component: <MovieDatabase /> },
    { name: "News Reader", component: <NewsReader /> },
    { name: "Recipe Finder", component: <RecipeFinder /> },
    { name: "Currency Converter", component: <CurrencyConverter /> },
    { name: "Book Library", component: <BookLibrary /> },
    { name: "Music Player", component: <MusicPlayer /> },
    { name: "Travel Planner", component: <TravelPlanner /> },
    { name: "Fitness Tracker", component: <FitnessTracker /> },
    { name: "Quiz App", component: <QuizApp /> },
  ];

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  return (
    <div className="flex flex-col h-screen">
      {/* Header */}
      <Header />

      {/* Body */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <Sidebar
          projects={projects}
          onSelectProject={setSelectedProject}
          isOpen={isSidebarOpen}
          toggleSidebar={toggleSidebar}
        />

        {/* Main Panel */}
        <main className="flex-1 bg-gray-100 p-6 overflow-auto">
          <Suspense fallback={<div>Loading project...</div>}>
            {selectedProject ? selectedProject : <h1 className="text-3xl font-bold">Select a project from the sidebar</h1>}
          </Suspense>
        </main>

        {/* Right Column */}
        <RightColumn />
      </div>
    </div>
  );
}

export default App;
