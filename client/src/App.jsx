import Header from "./components/layout/Header";
import SearchBar from "./components/search/SearchBar";
import ResearchProgress from "./components/progress/ResearchProgress";

function App() {
  return (
    <div className="min-h-screen bg-slate-950">
      <Header />
      <SearchBar />
      <ResearchProgress />
      
    </div>
  );
}

export default App;