import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { 
  Shield, 
  Target, 
  Users, 
  Calendar, 
  Award, 
  MapPin, 
  Clock,
  ChevronRight,
  Crosshair,
  Radio,
  Map
} from 'lucide-react';
import { mockOperations, mockMembers, mockMissionStats, mockNews } from '../data/mock';

const HomePage = () => {
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'about', 'operations', 'roster', 'recruitment'];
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
              {['About', 'Operations', 'Roster', 'Recruitment'].map((item) => (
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
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-gray-900 to-black"></div>
        <div className="absolute inset-0 opacity-20">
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
            <Button 
              size="lg" 
              className="bg-red-600 hover:bg-red-700 text-white border-none transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-red-500/25"
            >
              <Users className="mr-2 h-5 w-5" />
              Join the Unit
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              className="border-gray-600 text-gray-300 hover:bg-gray-800 hover:text-white transition-all duration-300 transform hover:scale-105"
            >
              <Map className="mr-2 h-5 w-5" />
              View Operations
            </Button>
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

      {/* Operations Section */}
      <section id="operations" className="py-20 bg-slate-900">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">Recent Operations</h2>
            <p className="text-xl text-gray-300">
              Tactical missions and training exercises conducted by Task Force Reaper.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {mockOperations.map((operation, index) => (
              <Card 
                key={operation.id} 
                className="bg-gray-800/50 border-gray-700 hover:bg-gray-800/70 transition-all duration-300 transform hover:scale-105 hover:shadow-xl group"
              >
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <Badge 
                      variant={operation.status === 'Completed' ? 'default' : 'secondary'}
                      className={operation.status === 'Completed' ? 'bg-green-700 text-green-100' : 'bg-yellow-700 text-yellow-100'}
                    >
                      {operation.status}
                    </Badge>
                    <span className="text-sm text-gray-400">{operation.type}</span>
                  </div>
                  <CardTitle className="text-white group-hover:text-red-400 transition-colors">
                    {operation.name}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-300 mb-4">{operation.description}</p>
                  <div className="space-y-2 text-sm text-gray-400">
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 mr-2" />
                      {operation.date}
                    </div>
                    <div className="flex items-center">
                      <Users className="h-4 w-4 mr-2" />
                      {operation.participants} participants
                    </div>
                    <div className="flex items-center">
                      <Clock className="h-4 w-4 mr-2" />
                      {operation.duration}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Roster Section */}
      <section id="roster" className="py-20 bg-gradient-to-b from-gray-900 to-slate-900">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">Unit Roster</h2>
            <p className="text-xl text-gray-300">
              Meet the elite operators of Task Force Reaper.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {mockMembers.map((member) => (
              <Card 
                key={member.id} 
                className="bg-gray-800/50 border-gray-700 hover:bg-gray-800/70 transition-all duration-300 transform hover:scale-105 hover:shadow-xl text-center group"
              >
                <CardHeader>
                  <Avatar className="h-20 w-20 mx-auto mb-4 ring-2 ring-red-500/20 group-hover:ring-red-500/40 transition-all">
                    <AvatarImage src={member.avatar} alt={member.name} />
                    <AvatarFallback className="bg-gray-700 text-gray-300">
                      {member.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <CardTitle className="text-white group-hover:text-red-400 transition-colors">
                    {member.callsign}
                  </CardTitle>
                  <p className="text-red-400 font-medium">{member.rank}</p>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-300 mb-2">{member.name}</p>
                  <p className="text-sm text-gray-400 mb-2">{member.role}</p>
                  <p className="text-sm text-gray-500">{member.specialization}</p>
                  <div className="mt-4 text-xs text-gray-400">
                    {member.experience} experience
                  </div>
                </CardContent>
              </Card>
            ))}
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

          <Button 
            size="lg" 
            className="bg-red-600 hover:bg-red-700 text-white transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-red-500/25"
          >
            <Radio className="mr-2 h-5 w-5" />
            Apply Now
            <ChevronRight className="ml-2 h-5 w-5" />
          </Button>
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