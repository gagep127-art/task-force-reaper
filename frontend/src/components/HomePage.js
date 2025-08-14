import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { 
  Shield, 
  Target, 
  Users, 
  Award, 
  ChevronRight,
  Crosshair,
  Radio,
  Map
} from 'lucide-react';
import { mockMissionStats } from '../data/mock';

const HomePage = () => {
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'about', 'action', 'recruitment'];
      const scrollPosition = window.scrollY + 100;

      sections.forEach(section => {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
          }
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-slate-900 text-gray-100">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-sm border-b border-red-900/20">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Crosshair className="h-8 w-8 text-red-500" />
              <span className="text-xl font-bold text-white">TASK FORCE REAPER</span>
            </div>
            <div className="hidden md:flex space-x-8">
              {['About', 'Action', 'Recruitment'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="text-gray-300 hover:text-red-400 transition-colors duration-300 font-medium"
                >
                  {item}
                </a>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image - Your Task Force Reaper Team Photo */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('https://i.imgur.com/qImuXJM.jpeg')`,
          }}
        ></div>
        
        {/* Dark Overlay for text readability */}
        <div className="absolute inset-0 bg-black/60"></div>
        
        {/* Additional gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-black/40 via-transparent to-black/60"></div>
        
        {/* Subtle pattern overlay */}
        <div className="absolute inset-0 opacity-10">
          <div className="w-full h-full" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.03'%3E%3Ccircle cx='30' cy='30' r='1'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            backgroundRepeat: 'repeat'
          }}>
          </div>
        </div>
        
        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
          <div className="mb-8 animate-fade-in">
            <div className="inline-flex items-center space-x-2 bg-red-900/20 border border-red-500/30 rounded-full px-4 py-2 mb-6">
              <Shield className="h-4 w-4 text-red-400" />
              <span className="text-red-300 text-sm font-medium">ELITE MILSIM UNIT</span>
            </div>
          </div>
          
          <h1 className="text-6xl md:text-8xl font-bold mb-6 bg-gradient-to-r from-gray-100 via-red-200 to-gray-300 bg-clip-text text-transparent animate-fade-in-up">
            TASK FORCE<br />REAPER
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed animate-fade-in-up-delay">
            Elite military simulation unit specializing in tactical operations, 
            strategic warfare, and precision teamwork in realistic combat scenarios.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up-delay-2">
            <a 
              href="https://discord.gg/2MEWeYuZzW" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              <Button 
                size="lg" 
                className="bg-red-600 hover:bg-red-700 text-white border-none transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-red-500/25"
              >
                <Users className="mr-2 h-5 w-5" />
                Join the Unit
              </Button>
            </a>
            <Dialog>
              <DialogTrigger asChild>
                <Button 
                  variant="outline" 
                  size="lg"
                  className="border-gray-600 text-gray-300 hover:bg-gray-800 hover:text-white transition-all duration-300 transform hover:scale-105"
                >
                  <Map className="mr-2 h-5 w-5" />
                  Learn More
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto bg-gray-900 border-gray-700">
                <DialogHeader>
                  <DialogTitle className="text-2xl font-bold text-white mb-4">Task Force Reaper Rules</DialogTitle>
                </DialogHeader>
                <div className="space-y-6 text-gray-300">
                  
                  {/* General Conduct */}
                  <div>
                    <h3 className="text-xl font-semibold text-red-400 mb-3">General Conduct</h3>
                    <ul className="space-y-2 list-disc list-inside">
                      <li><strong>Respect All Members</strong> – No harassment, hate speech, or discrimination.</li>
                      <li><strong>Mic Required</strong> – Mics are mandatory for full comms in-game and on Discord.</li>
                      <li><strong>Age Limit</strong> – Must be 16+ to join.</li>
                      <li><strong>Keep It Clean</strong> – No explicit, offensive, or illegal content.</li>
                    </ul>
                  </div>

                  {/* Milsim Behavior */}
                  <div>
                    <h3 className="text-xl font-semibold text-red-400 mb-3">Milsim Behavior</h3>
                    <ul className="space-y-2 list-disc list-inside">
                      <li><strong>Stay in Character</strong> – Remain immersed during ops unless technical issues arise.</li>
                      <li><strong>Follow Command</strong> – Obey your chain of command during missions.</li>
                      <li><strong>Work as a Team</strong> – Lone-wolfing is discouraged unless mission-specific.</li>
                      <li><strong>No Toxicity</strong> – Keep it respectful; no arguing or negative behavior.</li>
                    </ul>
                  </div>

                  {/* Gameplay */}
                  <div>
                    <h3 className="text-xl font-semibold text-red-400 mb-3">Gameplay</h3>
                    <ul className="space-y-2 list-disc list-inside">
                      <li><strong>No Cheating</strong> – Exploits, unauthorized mods, or hacks are banned.</li>
                      <li><strong>Use Proper Loadouts</strong> – Stick to gear assigned for your role.</li>
                      <li><strong>Stay on Comms</strong> – Use correct channels and follow radio discipline.</li>
                      <li><strong>Engage Realistically</strong> – Follow ROE and mission guidelines.</li>
                    </ul>
                  </div>

                  {/* Channels & Comms */}
                  <div>
                    <h3 className="text-xl font-semibold text-red-400 mb-3">Channels & Comms</h3>
                    <ul className="space-y-2 list-disc list-inside">
                      <li><strong>Use Correct Channels</strong> – Post in appropriate text/voice areas.</li>
                      <li><strong>Voice Channel Etiquette</strong> – Mute if not contributing.</li>
                    </ul>
                  </div>

                  {/* Attendance */}
                  <div>
                    <h3 className="text-xl font-semibold text-red-400 mb-3">Attendance</h3>
                    <ul className="space-y-2 list-disc list-inside">
                      <li><strong>Be On Time</strong> – RSVP and notify if you can't attend.</li>
                      <li><strong>Be Ready</strong> – Game updated and mods installed before missions.</li>
                    </ul>
                  </div>

                  {/* Discipline & Internal Affairs */}
                  <div>
                    <h3 className="text-xl font-semibold text-red-400 mb-3">Discipline & Internal Affairs</h3>
                    <ul className="space-y-2 list-disc list-inside">
                      <li><strong>Enforcement</strong> – Rule violations may result in warnings, temp bans, or permanent bans.</li>
                      <li><strong>Leadership Decisions</strong> – Final during ops; bring issues up respectfully after.</li>
                      <li><strong>@Internal Affairs</strong> – For confidential complaints or issues you can't take to command, contact Internal Affairs. All reports are kept private and reviewed fairly.</li>
                    </ul>
                  </div>

                  {/* Server Rules & Structure */}
                  <div>
                    <h3 className="text-xl font-semibold text-red-400 mb-3">Server Rules & Structure</h3>
                    
                    <div className="mb-4">
                      <h4 className="text-lg font-medium text-gray-200 mb-2">Game Master (GM)</h4>
                      <ul className="space-y-2 list-disc list-inside ml-4">
                        <li>GM has full authority during ops.</li>
                        <li>GMs ensure everyone gets to use their MOS. If not applicable, run as ground.</li>
                        <li>Large ops should be prepped with a WARNO and submitted through Chain of Command.</li>
                      </ul>
                    </div>
                    
                    <div>
                      <h4 className="text-lg font-medium text-gray-200 mb-2">Players</h4>
                      <ul className="space-y-2 list-disc list-inside ml-4">
                        <li>Wear your assigned kit/uniform.</li>
                        <li>Show respect at all times – before, during, and after ops.</li>
                        <li><strong>Zero Tolerance for Team Killing</strong> – Accidents must be acknowledged; intentional TKs must be reported.</li>
                        <li>Play your MOS. If none available, GM decides temporary roles.</li>
                        <li>Do not argue with GMs during ops. Provide feedback after. Serious issues go up the chain.</li>
                      </ul>
                    </div>
                  </div>

                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {/* Stats Strip */}
        <div className="absolute bottom-0 left-0 right-0 bg-black/60 backdrop-blur-sm border-t border-red-900/20">
          <div className="max-w-7xl mx-auto px-6 py-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              <div className="hover:transform hover:scale-105 transition-all duration-300">
                <div className="text-2xl font-bold text-red-400">{mockMissionStats.totalOperations}</div>
                <div className="text-sm text-gray-400">Operations</div>
              </div>
              <div className="hover:transform hover:scale-105 transition-all duration-300">
                <div className="text-2xl font-bold text-red-400">{mockMissionStats.successRate}%</div>
                <div className="text-sm text-gray-400">Success Rate</div>
              </div>
              <div className="hover:transform hover:scale-105 transition-all duration-300">
                <div className="text-2xl font-bold text-red-400">{mockMissionStats.activeMembers}</div>
                <div className="text-sm text-gray-400">Active Members</div>
              </div>
              <div className="hover:transform hover:scale-105 transition-all duration-300">
                <div className="text-2xl font-bold text-red-400">{mockMissionStats.yearsActive}</div>
                <div className="text-sm text-gray-400">Years Active</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-gradient-to-b from-slate-900 to-gray-900">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">Mission & Values</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Dedicated to realistic military simulation with emphasis on teamwork, discipline, and tactical excellence.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="bg-gray-800/50 border-gray-700 hover:bg-gray-800/70 transition-all duration-300 transform hover:scale-105 hover:shadow-xl">
              <CardHeader>
                <Target className="h-12 w-12 text-red-400 mb-4" />
                <CardTitle className="text-white">Precision Operations</CardTitle>
              </CardHeader>
              <CardContent className="text-gray-300">
                Execute complex tactical maneuvers with military precision and strategic planning.
              </CardContent>
            </Card>

            <Card className="bg-gray-800/50 border-gray-700 hover:bg-gray-800/70 transition-all duration-300 transform hover:scale-105 hover:shadow-xl">
              <CardHeader>
                <Users className="h-12 w-12 text-red-400 mb-4" />
                <CardTitle className="text-white">Brotherhood</CardTitle>
              </CardHeader>
              <CardContent className="text-gray-300">
                Built on trust, loyalty, and mutual respect among all unit members.
              </CardContent>
            </Card>

            <Card className="bg-gray-800/50 border-gray-700 hover:bg-gray-800/70 transition-all duration-300 transform hover:scale-105 hover:shadow-xl">
              <CardHeader>
                <Award className="h-12 w-12 text-red-400 mb-4" />
                <CardTitle className="text-white">Excellence</CardTitle>
              </CardHeader>
              <CardContent className="text-gray-300">
                Commitment to continuous improvement and maintaining the highest standards.
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Action in the Field - Video Section */}
      <section id="action" className="py-20 bg-gradient-to-b from-slate-900 to-gray-900">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">Action in the Field</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              See Task Force Reaper in action during live tactical operations. 
              Experience the intensity and precision of our elite milsim unit.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <Card className="bg-gray-800/50 border-gray-700 overflow-hidden hover:bg-gray-800/70 transition-all duration-300 transform hover:scale-[1.02] hover:shadow-2xl">
              <CardContent className="p-0">
                <div className="relative">
                  <video 
                    className="w-full h-auto rounded-lg"
                    controls
                    poster="https://i.imgur.com/89K6n3s_d.webp?maxwidth=760&fidelity=grand"
                    preload="metadata"
                  >
                    <source src="https://i.imgur.com/89K6n3s.mp4" type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                  
                  {/* Video Overlay Info */}
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                    <div className="flex items-center justify-between text-white">
                      <div>
                        <h3 className="text-lg font-semibold mb-2">Live Tactical Operation</h3>
                        <p className="text-sm text-gray-300">Task Force Reaper executing precision maneuvers</p>
                      </div>
                      <div className="flex items-center space-x-4 text-sm text-gray-400">
                        <div className="flex items-center">
                          <Users className="h-4 w-4 mr-1" />
                          Squad Tactics
                        </div>
                        <div className="flex items-center">
                          <Target className="h-4 w-4 mr-1" />
                          Live Action
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Additional Video Info */}
            <div className="mt-8 text-center">
              <p className="text-gray-400 mb-6">
                This footage showcases our unit's tactical coordination, communication, and precision execution 
                during live milsim operations. Join us to experience this level of immersive military simulation.
              </p>
              <a 
                href="https://discord.gg/2MEWeYuZzW" 
                target="_blank" 
                rel="noopener noreferrer"
              >
                <Button 
                  size="lg" 
                  className="bg-red-600 hover:bg-red-700 text-white transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-red-500/25"
                >
                  <Radio className="mr-2 h-5 w-5" />
                  Join Our Operations
                  <ChevronRight className="ml-2 h-5 w-5" />
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Recruitment Section */}
      <section id="recruitment" className="py-20 bg-slate-900">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-8 text-white">Join Task Force Reaper</h2>
          <p className="text-xl text-gray-300 mb-12 leading-relaxed">
            Ready to take your milsim experience to the next level? We're looking for dedicated operators 
            who value teamwork, tactical excellence, and realistic military simulation.
          </p>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <Card className="bg-gray-800/50 border-gray-700 hover:bg-gray-800/70 transition-all duration-300">
              <CardHeader>
                <CardTitle className="text-white">Requirements</CardTitle>
              </CardHeader>
              <CardContent className="text-gray-300 text-left">
                <ul className="space-y-2">
                  <li>• Age 18+ with mature attitude</li>
                  <li>• Previous milsim experience preferred</li>
                  <li>• Reliable equipment and communication</li>
                  <li>• Commitment to training schedule</li>
                  <li>• Team-oriented mindset</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-gray-800/50 border-gray-700 hover:bg-gray-800/70 transition-all duration-300">
              <CardHeader>
                <CardTitle className="text-white">What We Offer</CardTitle>
              </CardHeader>
              <CardContent className="text-gray-300 text-left">
                <ul className="space-y-2">
                  <li>• Professional training programs</li>
                  <li>• Access to premium events</li>
                  <li>• Brotherhood and camaraderie</li>
                  <li>• Leadership opportunities</li>
                  <li>• Equipment support</li>
                </ul>
              </CardContent>
            </Card>
          </div>

          <a 
            href="https://discord.gg/2MEWeYuZzW" 
            target="_blank" 
            rel="noopener noreferrer"
          >
            <Button 
              size="lg" 
              className="bg-red-600 hover:bg-red-700 text-white transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-red-500/25"
            >
              <Radio className="mr-2 h-5 w-5" />
              Apply Now
              <ChevronRight className="ml-2 h-5 w-5" />
            </Button>
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black border-t border-gray-800 py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center space-x-3 mb-4 md:mb-0">
              <Crosshair className="h-6 w-6 text-red-500" />
              <span className="text-lg font-bold text-white">TASK FORCE REAPER</span>
            </div>
            <div className="text-gray-400 text-sm">
              © 2024 Task Force Reaper. Elite Milsim Unit.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;