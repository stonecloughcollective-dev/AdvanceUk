import { useState, useEffect } from 'react';
import { 
  Trees, 
  Users, 
  Scale, 
  Menu, 
  X, 
  CheckCircle,
  Footprints,
  Lightbulb,
  AlertTriangle,
  BookOpen,
} from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    village: 'Stoneclough',
    priorityIssue: 'Canal & River Improvements',
    supportType: 'I pledge my vote',
  });

  const addSupporterMutation = trpc.supporters.add.useMutation({
    onSuccess: () => {
      toast.success("Welcome to the Fight!", {
        description: "Your support has been logged. Redirecting to Advance UK...",
        duration: 3000,
      });
      setFormData({ 
        name: '', 
        email: '', 
        village: 'Stoneclough', 
        priorityIssue: 'Canal & River Improvements', 
        supportType: 'I pledge my vote' 
      });
      // Redirect to Advance UK website after 2 seconds
      setTimeout(() => {
        window.location.href = 'https://www.advanceuk.org';
      }, 2000);
    },
    onError: (error) => {
      toast.error("Submission failed", {
        description: error.message || "Please check your connection and try again.",
      });
    },
  });

  // Scroll Effects
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Handle Form Submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    addSupporterMutation.mutate(formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const scrollToSection = (id: string) => {
    setIsMenuOpen(false);
    const element = document.getElementById(id);
    if (element) element.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-md py-2' : 'bg-blue-900/95 backdrop-blur-sm py-4'}`}>
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            {/* Logo Mark */}
            <div className="bg-red-700 text-white p-2 rounded-sm font-serif font-bold text-xl shadow-sm border border-white/20">JT</div>
            <div className="flex flex-col">
              <span className={`font-bold text-xl tracking-tight leading-none ${scrolled ? 'text-blue-900' : 'text-white'}`}>
                JACK TEBAY
              </span>
              <span className={`text-xs font-bold uppercase tracking-widest ${scrolled ? 'text-red-700' : 'text-slate-300'}`}>
                Advance UK
              </span>
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {['Our Walks', 'Youth', 'Honest Politics'].map((item) => (
              <button 
                key={item}
                onClick={() => scrollToSection(item.toLowerCase().replace(' ', '-'))} 
                className={`text-sm font-bold uppercase tracking-wide hover:text-red-600 transition-colors ${scrolled ? 'text-slate-700' : 'text-slate-200'}`}
              >
                {item}
              </button>
            ))}
            <Button 
              onClick={() => scrollToSection('join')} 
              className="bg-red-700 hover:bg-red-800 text-white px-6 py-2 rounded font-bold uppercase tracking-wider transition shadow-md"
            >
              Join The Fight
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <button className="md:hidden z-50" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X className="text-slate-800" /> : <Menu className="text-white" />}
          </button>
        </div>

        {/* Mobile Menu Dropdown */}
        {isMenuOpen && (
          <div className="absolute top-0 left-0 w-full h-screen bg-blue-900 flex flex-col items-center justify-center gap-8 text-xl md:hidden z-40">
            <button onClick={() => scrollToSection('our-walks')} className="font-bold text-white uppercase">Our Walks</button>
            <button onClick={() => scrollToSection('youth')} className="font-bold text-white uppercase">Youth Services</button>
            <button onClick={() => scrollToSection('honest-politics')} className="font-bold text-white uppercase">Honest Politics</button>
            <Button 
              onClick={() => scrollToSection('join')} 
              className="bg-red-600 text-white px-8 py-3 rounded font-bold uppercase"
            >
              Join the Fight
            </Button>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <header className="relative min-h-[90vh] flex items-center justify-center bg-blue-900 overflow-hidden pt-20">
        {/* Graphic Elements */}
        <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/diagmonds-light.png')]"></div>
        <div className="absolute bottom-0 left-0 w-full h-64 bg-gradient-to-t from-blue-900 to-transparent z-10"></div>
        
        <div className="relative z-10 container mx-auto px-4 grid md:grid-cols-12 gap-12 items-center">
          <div className="md:col-span-8 text-center md:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-1 mb-6 border-l-4 border-red-600 bg-blue-800/50 backdrop-blur-md">
              <span className="text-white font-bold tracking-wider uppercase text-sm">Stoneclough • Prestolee • Ringley</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-black text-white mb-6 leading-tight">
              RESTORE OUR <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-white">RIVERSIDE PRIDE.</span>
            </h1>
            
            <p className="text-xl text-blue-100 mb-10 max-w-2xl font-medium leading-relaxed">
              Our canals and walks should be our jewel, not a safety hazard.
              <br />
              Our youth need real opportunities, not locked doors.
              <br />
              <span className="text-white font-bold border-b-2 border-red-600 pb-0.5">It is time for honest politics.</span>
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <Button onClick={() => scrollToSection('join')} className="bg-red-700 hover:bg-red-800 text-white px-8 py-4 rounded font-bold uppercase tracking-widest transition shadow-lg border-b-4 border-red-900">
                Stand With Jack
              </Button>
              <Button onClick={() => scrollToSection('our-walks')} variant="outline" className="border-2 border-blue-300 hover:border-white text-blue-100 hover:text-white px-8 py-4 rounded font-bold uppercase tracking-widest transition bg-transparent">
                See The Plan
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Pillar 1: The Green Network (Canals & Walks) */}
      <section id="our-walks" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-12 items-center mb-16">
            <div className="md:w-1/2">
              <div className="inline-block p-3 bg-blue-100 rounded-full text-blue-800 mb-4">
                <Footprints size={32} />
              </div>
              <h2 className="text-4xl font-black text-blue-900 mb-6 uppercase">Reclaiming Our <br/><span className="text-red-700">Walks & Waterways</span></h2>
              <p className="text-lg text-slate-700 mb-6 leading-relaxed">
                The canal towpath and river walks are the veins of our villages. In our recent survey, you told us they are your most valued asset—but you also told us you feel unsafe using them.
              </p>
              <div className="bg-slate-50 border-l-4 border-red-600 p-4 mb-6">
                <p className="italic text-slate-600 font-medium">"Better lighting for evening use... it's a lovely village but lacks safe connections."</p>
                <p className="text-xs text-slate-500 mt-2 uppercase font-bold">— Local Resident Survey Response</p>
              </div>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <CheckCircle className="text-green-600 shrink-0 mt-1" />
                  <span className="text-slate-800 font-medium"><strong>Smart Lighting:</strong> Install non-intrusive, motion-sensitive lighting on key towpath sections for evening safety.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="text-green-600 shrink-0 mt-1" />
                  <span className="text-slate-800 font-medium"><strong>Path Restoration:</strong> Fix the muddy, eroded sections that make the river path inaccessible for elderly residents and prams.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="text-green-600 shrink-0 mt-1" />
                  <span className="text-slate-800 font-medium"><strong>Green Guardians:</strong> Establish an official, council-backed "Friends of the Riverside" group with funding for tools and maintenance.</span>
                </li>
              </ul>
            </div>
            <div className="md:w-1/2">
                <div className="aspect-square bg-slate-100 rounded-2xl relative overflow-hidden border border-slate-200 shadow-xl">
                    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-50"></div>
                    <div className="absolute top-1/4 -left-12 w-96 h-12 bg-blue-500 rotate-12 opacity-20 blur-xl"></div>
                    <div className="absolute bottom-1/4 -right-12 w-96 h-12 bg-teal-500 -rotate-12 opacity-20 blur-xl"></div>
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-center p-8">
                            <Trees size={64} className="text-blue-800 mx-auto mb-4" />
                            <h3 className="text-2xl font-bold text-blue-900">Connecting Stoneclough, Prestolee & Ringley</h3>
                        </div>
                    </div>
                </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pillar 2: Youth Services */}
      <section id="youth" className="py-20 bg-slate-100 border-y border-slate-200">
        <div className="max-w-6xl mx-auto px-4">
           <div className="flex flex-col md:flex-row-reverse gap-12 items-center">
            <div className="md:w-1/2">
              <div className="inline-block p-3 bg-red-100 rounded-full text-red-700 mb-4">
                <Users size={32} />
              </div>
              <h2 className="text-4xl font-black text-blue-900 mb-6 uppercase">Investing in <br/><span className="text-red-700">Our Youth</span></h2>
              <p className="text-lg text-slate-700 mb-6 leading-relaxed">
                "Boredom leads to trouble." It's what every parent in Stoneclough tells me. With Zacs closed and facilities dwindling, our young people have nowhere to go.
              </p>
              <p className="text-lg text-slate-700 mb-8 leading-relaxed">
                We don't just need a room with a ping-pong table. We need to give them a future.
              </p>
              <div className="grid grid-cols-1 gap-4">
                <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200 flex gap-4 items-start">
                    <Lightbulb className="text-blue-600 shrink-0" />
                    <div>
                        <h4 className="font-bold text-blue-900">The Skills Hub</h4>
                        <p className="text-sm text-slate-600">A dedicated space for workshops: coding, bike repair, carpentry, and digital media. Let's turn "boredom" into "building."</p>
                    </div>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200 flex gap-4 items-start">
                    <Users className="text-blue-600 shrink-0" />
                    <div>
                        <h4 className="font-bold text-blue-900">Mentorship Network</h4>
                        <p className="text-sm text-slate-600">Connecting local tradespeople and professionals with youth who want to learn a craft.</p>
                    </div>
                </div>
              </div>
            </div>
            <div className="md:w-1/2">
                 <div className="bg-blue-900 text-white p-8 rounded-2xl shadow-2xl">
                    <h3 className="text-2xl font-bold mb-6 border-b border-blue-700 pb-4">What You Asked For:</h3>
                    <div className="space-y-4">
                        <div className="flex justify-between items-center">
                            <span>Youth Clubs / Activities</span>
                            <span className="font-bold text-red-400">High Priority</span>
                        </div>
                        <div className="w-full bg-blue-800 h-2 rounded-full"><div className="bg-red-500 h-2 rounded-full w-[85%]"></div></div>
                        
                        <div className="flex justify-between items-center mt-4">
                            <span>Practical Skills Workshops</span>
                            <span className="font-bold text-red-400">High Priority</span>
                        </div>
                        <div className="w-full bg-blue-800 h-2 rounded-full"><div className="bg-red-500 h-2 rounded-full w-[70%]"></div></div>

                        <div className="flex justify-between items-center mt-4">
                            <span>Safe Social Spaces</span>
                            <span className="font-bold text-red-400">High Priority</span>
                        </div>
                        <div className="w-full bg-blue-800 h-2 rounded-full"><div className="bg-red-500 h-2 rounded-full w-[75%]"></div></div>
                    </div>
                    <p className="text-xs text-blue-300 mt-6">*Based on Community Deep Dive Survey Data</p>
                 </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pillar 3: Honest Politics */}
      <section id="honest-politics" className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="inline-block p-3 bg-slate-100 rounded-full text-slate-800 mb-4">
            <Scale size={32} />
          </div>
          <h2 className="text-4xl font-black text-blue-900 mb-6 uppercase">Honest Politics.<br/><span className="text-red-700">Local Accountability.</span></h2>
          <p className="text-xl text-slate-600 mb-10 leading-relaxed">
            Residents feel ignored. Decisions are made behind closed doors.
            <br/>
            I am committing to a radical new standard of transparency.
          </p>
          
          <div className="grid md:grid-cols-3 gap-6 text-left">
             <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
                <BookOpen className="text-red-700 mb-3" size={28} />
                <h4 className="font-bold text-blue-900 mb-2">The Public Ledger</h4>
                <p className="text-sm text-slate-600">An online tracker showing exactly how our council tax is spent in the ward, updated monthly.</p>
             </div>
             <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
                <AlertTriangle className="text-red-700 mb-3" size={28} />
                <h4 className="font-bold text-blue-900 mb-2">Report & Repair</h4>
                <p className="text-sm text-slate-600">Direct action on the "hotspots" you identified: Speeding at The Grapes and Fly-tipping on Hulme Road.</p>
             </div>
             <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
                <Users className="text-red-700 mb-3" size={28} />
                <h4 className="font-bold text-blue-900 mb-2">Village Meetings</h4>
                <p className="text-sm text-slate-600">Quarterly town halls in Stoneclough, Prestolee, and Ringley. No hiding.</p>
             </div>
          </div>
        </div>
      </section>

      {/* Join Section */}
      <section id="join" className="py-24 bg-blue-900 text-white">
        <div className="max-w-5xl mx-auto px-4">
          <div className="bg-white rounded-2xl shadow-2xl overflow-hidden grid md:grid-cols-2">
            
            <div className="p-10 bg-blue-950 relative overflow-hidden flex flex-col justify-center">
              <div className="absolute top-0 right-0 w-64 h-64 bg-red-600 rounded-full blur-3xl opacity-10 transform translate-x-1/2 -translate-y-1/2"></div>
              <h2 className="text-4xl font-black uppercase mb-6 relative z-10">Let's Get To Work.</h2>
              <p className="text-blue-200 mb-8 text-lg relative z-10">
                We have the data. We know the problems. Now we need the political will to fix them.
              </p>
              <div className="space-y-4 relative z-10">
                 <div className="flex items-center gap-3 text-blue-100">
                    <CheckCircle className="text-red-500" /> <span>Protect our Green Spaces</span>
                 </div>
                 <div className="flex items-center gap-3 text-blue-100">
                    <CheckCircle className="text-red-500" /> <span>Build facilities for our Youth</span>
                 </div>
                 <div className="flex items-center gap-3 text-blue-100">
                    <CheckCircle className="text-red-500" /> <span>Demand Honest Politics</span>
                 </div>
              </div>
            </div>

            <div className="p-10 bg-white text-slate-900">
              <form onSubmit={handleSubmit} className="space-y-5">
                <h3 className="text-2xl font-bold text-blue-900 uppercase mb-4">Join the Campaign</h3>
                
                <div>
                  <Label htmlFor="name" className="text-xs font-bold text-slate-500 uppercase mb-1">Full Name</Label>
                  <Input 
                    required
                    type="text" 
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full"
                    placeholder="John Smith"
                  />
                </div>

                <div>
                  <Label htmlFor="email" className="text-xs font-bold text-slate-500 uppercase mb-1">Email Address</Label>
                  <Input 
                    required
                    type="email" 
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full"
                    placeholder="john@example.com"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                      <Label htmlFor="village" className="text-xs font-bold text-slate-500 uppercase mb-1">Village</Label>
                      <Select 
                        name="village"
                        value={formData.village}
                        onValueChange={(value) => setFormData({ ...formData, village: value })}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Stoneclough">Stoneclough</SelectItem>
                          <SelectItem value="Prestolee">Prestolee</SelectItem>
                          <SelectItem value="Ringley">Ringley</SelectItem>
                          <SelectItem value="Other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                  </div>
                  <div>
                      <Label htmlFor="priorityIssue" className="text-xs font-bold text-slate-500 uppercase mb-1">Top Priority</Label>
                      <Select 
                        name="priorityIssue"
                        value={formData.priorityIssue}
                        onValueChange={(value) => setFormData({ ...formData, priorityIssue: value })}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Canal & River Improvements">Canal & River Walks</SelectItem>
                          <SelectItem value="Youth Services">Youth Services</SelectItem>
                          <SelectItem value="Road Safety (Speeding)">Road Safety</SelectItem>
                          <SelectItem value="Honest Politics">Honest Politics</SelectItem>
                        </SelectContent>
                      </Select>
                  </div>
                </div>

                <div>
                  <Label htmlFor="supportType" className="text-xs font-bold text-slate-500 uppercase mb-1">How can you help?</Label>
                  <Select 
                    name="supportType"
                    value={formData.supportType}
                    onValueChange={(value) => setFormData({ ...formData, supportType: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="I pledge my vote">I pledge my vote</SelectItem>
                      <SelectItem value="I can deliver leaflets">I can deliver leaflets</SelectItem>
                      <SelectItem value="I can display a poster">I can display a poster</SelectItem>
                      <SelectItem value="I want to donate">I want to donate</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Button 
                  type="submit" 
                  disabled={addSupporterMutation.isPending}
                  className="w-full bg-red-700 hover:bg-red-800 text-white py-4 rounded font-bold uppercase tracking-widest transition shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {addSupporterMutation.isPending ? 'Processing...' : 'Count Me In'}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-blue-950 text-slate-400 py-12 border-t border-blue-900">
        <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <h4 className="text-white font-bold text-xl uppercase tracking-wider">Jack Tebay</h4>
            <p className="text-sm text-red-500 font-bold uppercase">Advance UK • Riverside Villages</p>
            <p className="text-xs mt-2 opacity-60 max-w-md">
              Promoted by Jack Tebay. Data collected in compliance with GDPR for the purpose of local political campaigning and community improvement.
            </p>
          </div>
          <div className="flex gap-6 text-sm font-bold uppercase tracking-wide">
            <a href="#" className="hover:text-white transition">Privacy</a>
            <a href="#" className="hover:text-white transition">Contact</a>
            <a href="#" className="hover:text-white transition">Volunteer</a>
          </div>
        </div>
      </footer>

    </div>
  );
}
