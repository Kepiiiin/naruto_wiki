// src/pages/NarutoWikiPage.jsx
import React, { useState } from 'react';
import Navbar from '../../components/Navbar';

function LandingPage() {
  const [activeTab, setActiveTab] = useState('overview');

  const mainCharacters = [
    {
      name: "Naruto Uzumaki",
      title: "Seventh Hokage",
      clan: "Uzumaki Clan",
      village: "Konohagakure",
      image: "/assets/naruto/naruto.jpg",
      jutsu: ["Rasengan", "Shadow Clone Jutsu", "Sage Mode"],
      description: "Protagonist of the series, dreams of becoming Hokage and gaining recognition from the village."
    },
    {
      name: "Sasuke Uchiha",
      title: "Last Uchiha",
      clan: "Uchiha Clan",
      village: "Konohagakure",
      image: "/assets/naruto/sasuke.jpg",
      jutsu: ["Chidori", "Sharingan", "Amaterasu"],
      description: "Naruto's rival and best friend, seeks revenge for his clan's massacre."
    },
    {
      name: "Sakura Haruno",
      title: "Medical Ninja",
      clan: "Haruno",
      village: "Konohagakure",
      image: "/assets/naruto/sakura.jpg",
      jutsu: ["Chakra Control", "Medical Ninjutsu", "Cherry Blossom Impact"],
      description: "Member of Team 7, becomes one of the strongest medical ninjas under Tsunade's training."
    }
  ];

  const villages = [
    {
      name: "Konohagakure",
      symbol: "🍃",
      leader: "Hokage",
      country: "Land of Fire",
      description: "Hidden Leaf Village, known for its Will of Fire philosophy"
    },
    {
      name: "Sunagakure",
      symbol: "⏳",
      leader: "Kazekage",
      country: "Land of Wind",
      description: "Hidden Sand Village, known for its puppet masters"
    },
    {
      name: "Kirigakure",
      symbol: "💧",
      leader: "Mizukage",
      country: "Land of Water",
      description: "Hidden Mist Village, known for its Seven Ninja Swordsmen"
    },
    {
      name: "Kumogakure",
      symbol: "⚡",
      leader: "Raikage",
      country: "Land of Lightning",
      description: "Hidden Cloud Village, known for its powerful shinobi"
    }
  ];

  const storyline = [
    {
      arc: "Academy & Genin Arc",
      episodes: "1-33",
      description: "Naruto's graduation from the academy and formation of Team 7"
    },
    {
      arc: "Chunin Exams Arc",
      episodes: "34-80",
      description: "Team 7 participates in the Chunin Exams, Orochimaru's attack"
    },
    {
      arc: "Shippuden Arc",
      episodes: "220+",
      description: "Time skip, Akatsuki threat, and the Fourth Great Ninja War"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 via-white to-slate-50">
      
      <Navbar />

      {/* HERO SECTION - Wiki Style */}
      <header className="relative overflow-hidden bg-gradient-to-br from-orange-600 via-orange-500 to-yellow-500 mt-20">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiMwMDAiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzR2LTJoMnYyaC0yem0wIDR2LTJoMnYyaC0yem0wIDR2LTJoMnYyaC0yem0wIDR2LTJoMnYyaC0yem0wIDR2LTJoMnYyaC0yeiIvPjwvZz48L2c+PC9zdmc+')]"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-6 py-16">
          <div className="bg-white/10 backdrop-blur-sm border-2 border-white/30 rounded-2xl p-8 mb-6 inline-block">
            <h1 className="text-6xl font-bold text-white mb-2">NARUTO</h1>
            <p className="text-white/90 text-xl">ナルト - The Ninja Encyclopedia</p>
          </div>
          
          <div className="flex flex-wrap gap-3">
            <span className="bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-semibold border border-white/30">
              🎌 Manga
            </span>
            <span className="bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-semibold border border-white/30">
              📺 Anime
            </span>
            <span className="bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-semibold border border-white/30">
              🎮 Games
            </span>
            <span className="bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-semibold border border-white/30">
              🎬 Movies
            </span>
          </div>
        </div>
      </header>

      {/* INFO BOX - Wiki Style */}
      <section className="max-w-7xl mx-auto px-6 -mt-6">
        <div className="bg-white rounded-2xl shadow-xl border-4 border-orange-200 p-6 mb-8">
          <div className="grid md:grid-cols-3 gap-6">
            <div className="border-r border-slate-200 pr-6">
              <h3 className="font-bold text-lg mb-2 text-orange-600">Created by</h3>
              <p className="text-slate-700">Masashi Kishimoto</p>
            </div>
            <div className="border-r border-slate-200 pr-6">
              <h3 className="font-bold text-lg mb-2 text-orange-600">Original Run</h3>
              <p className="text-slate-700">1999 - 2017</p>
            </div>
            <div>
              <h3 className="font-bold text-lg mb-2 text-orange-600">Chapters/Episodes</h3>
              <p className="text-slate-700">700 Chapters / 720 Episodes</p>
            </div>
          </div>
        </div>
      </section>

      {/* TAB NAVIGATION */}
      <section className="max-w-7xl mx-auto px-6 mb-8">
        <div className="bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden">
          <div className="flex overflow-x-auto">
            <button 
              onClick={() => setActiveTab('overview')}
              className={`px-6 py-4 font-semibold transition-colors whitespace-nowrap ${
                activeTab === 'overview' 
                  ? 'bg-orange-500 text-white' 
                  : 'bg-white text-slate-700 hover:bg-orange-50'
              }`}
            >
              📖 Overview
            </button>
            <button 
              onClick={() => setActiveTab('characters')}
              className={`px-6 py-4 font-semibold transition-colors whitespace-nowrap ${
                activeTab === 'characters' 
                  ? 'bg-orange-500 text-white' 
                  : 'bg-white text-slate-700 hover:bg-orange-50'
              }`}
            >
              👥 Characters
            </button>
            <button 
              onClick={() => setActiveTab('villages')}
              className={`px-6 py-4 font-semibold transition-colors whitespace-nowrap ${
                activeTab === 'villages' 
                  ? 'bg-orange-500 text-white' 
                  : 'bg-white text-slate-700 hover:bg-orange-50'
              }`}
            >
              🏘️ Villages
            </button>
            <button 
              onClick={() => setActiveTab('storyline')}
              className={`px-6 py-4 font-semibold transition-colors whitespace-nowrap ${
                activeTab === 'storyline' 
                  ? 'bg-orange-500 text-white' 
                  : 'bg-white text-slate-700 hover:bg-orange-50'
              }`}
            >
              📚 Story Arcs
            </button>
          </div>
        </div>
      </section>

      {/* CONTENT SECTIONS */}
      <section className="max-w-7xl mx-auto px-6 mb-16">
        
        {/* OVERVIEW TAB */}
        {activeTab === 'overview' && (
          <div className="bg-white rounded-2xl shadow-lg p-8 border border-slate-200">
            <h2 className="text-4xl font-bold mb-6 text-slate-800 border-b-4 border-orange-500 pb-3">
              About Naruto
            </h2>
            
            <div className="prose max-w-none">
              <p className="text-lg leading-relaxed text-slate-700 mb-4">
                <strong>Naruto</strong> (ナルト) is a Japanese manga series written and illustrated by <strong>Masashi Kishimoto</strong>. 
                It tells the story of Naruto Uzumaki, a young ninja who seeks recognition from his peers and dreams of becoming the Hokage, 
                the leader of his village.
              </p>
              
              <div className="bg-orange-50 border-l-4 border-orange-500 p-6 my-6 rounded-r-lg">
                <h3 className="text-xl font-bold mb-3 text-orange-700">Plot Summary</h3>
                <p className="text-slate-700 leading-relaxed">
                  The story is told in two parts: the first set in Naruto's pre-teen years, and the second in his teens. 
                  The series is based on two one-shot manga by Kishimoto: Karakuri (1995), which earned Kishimoto an honorable 
                  mention in Shueisha's monthly Hop Step Award the following year, and Naruto (1997).
                </p>
              </div>

              <h3 className="text-2xl font-bold mt-8 mb-4 text-slate-800">Key Themes</h3>
              <ul className="grid md:grid-cols-2 gap-4 mb-6">
                <li className="bg-gradient-to-br from-orange-100 to-yellow-50 p-4 rounded-lg border border-orange-200">
                  <strong className="text-orange-700">🎯 Never Give Up:</strong> Naruto's determination and perseverance
                </li>
                <li className="bg-gradient-to-br from-orange-100 to-yellow-50 p-4 rounded-lg border border-orange-200">
                  <strong className="text-orange-700">🤝 Friendship:</strong> Bonds between teammates and rivals
                </li>
                <li className="bg-gradient-to-br from-orange-100 to-yellow-50 p-4 rounded-lg border border-orange-200">
                  <strong className="text-orange-700">⚔️ Growth:</strong> Character development and ninja progression
                </li>
                <li className="bg-gradient-to-br from-orange-100 to-yellow-50 p-4 rounded-lg border border-orange-200">
                  <strong className="text-orange-700">🕊️ Peace:</strong> Breaking the cycle of hatred and war
                </li>
              </ul>

              <div className="bg-slate-50 rounded-lg p-6 mt-8 border border-slate-200">
                <h3 className="text-xl font-bold mb-3 text-slate-800">Reception & Impact</h3>
                <p className="text-slate-700 mb-2">
                  Naruto is one of the best-selling manga series of all time, with over 250 million copies in circulation worldwide. 
                  The anime adaptation has been equally successful, airing in over 80 countries.
                </p>
                <div className="flex flex-wrap gap-2 mt-4">
                  <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm font-semibold">
                    🏆 Top 5 Best-Selling Manga
                  </span>
                  <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-semibold">
                    🌍 Global Phenomenon
                  </span>
                  <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-semibold">
                    📺 Multiple Anime Series
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* CHARACTERS TAB */}
        {activeTab === 'characters' && (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-lg p-8 border border-slate-200">
              <h2 className="text-4xl font-bold mb-6 text-slate-800 border-b-4 border-orange-500 pb-3">
                Main Characters
              </h2>
            </div>

            {mainCharacters.map((character, idx) => (
              <div key={idx} className="bg-white rounded-2xl shadow-lg overflow-hidden border-2 border-orange-200 hover:border-orange-400 transition-all">
                <div className="md:flex">
                  <div className="md:w-1/3 bg-gradient-to-br from-orange-100 to-yellow-50 flex items-center justify-center p-8">
                    <img 
                      src={character.image} 
                      alt={character.name}
                      className="w-full max-w-xs rounded-xl shadow-lg"
                      onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.nextSibling.style.display = 'flex';
                      }}
                    />
                    <div className="text-9xl hidden items-center justify-center">🥷</div>
                  </div>
                  
                  <div className="md:w-2/3 p-8">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-3xl font-bold text-slate-800 mb-1">{character.name}</h3>
                        <p className="text-orange-600 font-semibold text-lg">{character.title}</p>
                      </div>
                    </div>
                    
                    <div className="grid md:grid-cols-2 gap-4 mb-6">
                      <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                        <p className="text-sm text-slate-600 mb-1">Clan</p>
                        <p className="font-bold text-slate-800">{character.clan}</p>
                      </div>
                      <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                        <p className="text-sm text-slate-600 mb-1">Village</p>
                        <p className="font-bold text-slate-800">{character.village}</p>
                      </div>
                    </div>
                    
                    <p className="text-slate-700 mb-6 leading-relaxed">{character.description}</p>
                    
                    <div>
                      <h4 className="font-bold text-slate-800 mb-3">Notable Jutsu:</h4>
                      <div className="flex flex-wrap gap-2">
                        {character.jutsu.map((jutsu, jIdx) => (
                          <span key={jIdx} className="bg-orange-100 text-orange-700 px-4 py-2 rounded-full text-sm font-semibold border border-orange-300">
                            ⚡ {jutsu}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* VILLAGES TAB */}
        {activeTab === 'villages' && (
          <div className="bg-white rounded-2xl shadow-lg p-8 border border-slate-200">
            <h2 className="text-4xl font-bold mb-6 text-slate-800 border-b-4 border-orange-500 pb-3">
              Five Great Shinobi Villages
            </h2>
            
            <div className="grid md:grid-cols-2 gap-6">
              {villages.map((village, idx) => (
                <div key={idx} className="bg-gradient-to-br from-slate-50 to-white p-6 rounded-xl border-2 border-slate-200 hover:border-orange-400 hover:shadow-lg transition-all">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="text-5xl">{village.symbol}</div>
                    <div>
                      <h3 className="text-2xl font-bold text-slate-800">{village.name}</h3>
                      <p className="text-orange-600 font-semibold">{village.country}</p>
                    </div>
                  </div>
                  
                  <div className="bg-white p-4 rounded-lg border border-slate-200 mb-4">
                    <p className="text-sm text-slate-600 mb-1">Leader Title</p>
                    <p className="font-bold text-slate-800">{village.leader}</p>
                  </div>
                  
                  <p className="text-slate-700 leading-relaxed">{village.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* STORYLINE TAB */}
        {activeTab === 'storyline' && (
          <div className="bg-white rounded-2xl shadow-lg p-8 border border-slate-200">
            <h2 className="text-4xl font-bold mb-6 text-slate-800 border-b-4 border-orange-500 pb-3">
              Major Story Arcs
            </h2>
            
            <div className="space-y-6">
              {storyline.map((arc, idx) => (
                <div key={idx} className="bg-gradient-to-r from-orange-50 to-yellow-50 p-6 rounded-xl border-l-4 border-orange-500">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="text-2xl font-bold text-slate-800">{arc.arc}</h3>
                    <span className="bg-orange-500 text-white px-4 py-1 rounded-full text-sm font-semibold">
                      Episodes {arc.episodes}
                    </span>
                  </div>
                  <p className="text-slate-700 leading-relaxed">{arc.description}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 bg-slate-50 p-6 rounded-xl border border-slate-200">
              <h3 className="text-xl font-bold mb-4 text-slate-800">📺 Anime Series</h3>
              <ul className="space-y-2">
                <li className="flex items-center gap-3">
                  <span className="w-3 h-3 bg-orange-500 rounded-full"></span>
                  <span className="text-slate-700"><strong>Naruto:</strong> 220 Episodes (2002-2007)</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-3 h-3 bg-orange-500 rounded-full"></span>
                  <span className="text-slate-700"><strong>Naruto Shippuden:</strong> 500 Episodes (2007-2017)</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-3 h-3 bg-orange-500 rounded-full"></span>
                  <span className="text-slate-700"><strong>Boruto:</strong> Ongoing (2017-Present)</span>
                </li>
              </ul>
            </div>
          </div>
        )}
      </section>

      {/* FOOTER - Wiki Style */}
      <footer className="bg-slate-900 text-slate-300 py-12 border-t-4 border-orange-500">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="text-xl font-bold text-white mb-4">Naruto Wiki</h4>
              <p className="text-sm leading-relaxed">Comprehensive database for all things Naruto, maintained by fans worldwide.</p>
            </div>
            <div>
              <h5 className="font-bold text-white mb-4">Content</h5>
              <ul className="space-y-2 text-sm">
                <li className="hover:text-orange-400 cursor-pointer transition">Characters</li>
                <li className="hover:text-orange-400 cursor-pointer transition">Jutsu Database</li>
                <li className="hover:text-orange-400 cursor-pointer transition">Episode Guide</li>
                <li className="hover:text-orange-400 cursor-pointer transition">Manga Chapters</li>
              </ul>
            </div>
            <div>
              <h5 className="font-bold text-white mb-4">Community</h5>
              <ul className="space-y-2 text-sm">
                <li className="hover:text-orange-400 cursor-pointer transition">Forum</li>
                <li className="hover:text-orange-400 cursor-pointer transition">Fan Art</li>
                <li className="hover:text-orange-400 cursor-pointer transition">Discussion</li>
                <li className="hover:text-orange-400 cursor-pointer transition">Events</li>
              </ul>
            </div>
            <div>
              <h5 className="font-bold text-white mb-4">About</h5>
              <ul className="space-y-2 text-sm">
                <li className="hover:text-orange-400 cursor-pointer transition">About Wiki</li>
                <li className="hover:text-orange-400 cursor-pointer transition">Contribute</li>
                <li className="hover:text-orange-400 cursor-pointer transition">Guidelines</li>
                <li className="hover:text-orange-400 cursor-pointer transition">Contact</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-700 pt-8 text-center text-sm">
            <p>&copy; 2024 Naruto Wiki. Content licensed under CC-BY-SA. Naruto is © Masashi Kishimoto / Shueisha.</p>
            <p className="mt-2 text-slate-500">This is a fan-made wiki and is not affiliated with the official Naruto franchise.</p>
          </div>
        </div>
      </footer>

    </div>
  );
}

export default LandingPage;