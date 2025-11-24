import { useState, useEffect } from 'react';
import { 
  Menu, 
  X, 
  CheckCircle,
  Home,
  AlertCircle,
  Users,
  Shield,
  TreePine,
} from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";

export default function CampaignHome() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    village: 'Stoneclough',
    priorityIssue: 'HMOs & Housing',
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
        priorityIssue: 'HMOs & Housing', 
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
            {['Housing', 'Politics', 'Community'].map((item) => (
              <button 
                key={item}
                onClick={() => scrollToSection(item.toLowerCase())} 
                className={`text-sm font-bold uppercase tracking-wide hover:text-red-600 transition-colors ${scrolled ? 'text-slate-700' : 'text-slate-200'}`}
              >
                {item}
              </button>
            ))}
            <Button 
              onClick={() => scrollToSection('join')} 
              className="bg-red-700 hover:bg-red-800 text-white px-6 py-2 rounded font-bold uppercase tracking-wider transition shadow-md"
            >
              Support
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
            <button onClick={() => scrollToSection('housing')} className="font-bold text-white uppercase">Housing</button>
            <button onClick={() => scrollToSection('politics')} className="font-bold text-white uppercase">Politics</button>
            <button onClick={() => scrollToSection('community')} className="font-bold text-white uppercase">Community</button>
            <Button 
              onClick={() => scrollToSection('join')} 
              className="bg-red-600 text-white px-8 py-3 rounded font-bold uppercase"
            >
              Support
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
              <span className="text-white font-bold tracking-wider uppercase text-sm">Stoneclough • Prestolee • Ringley • Kearsley</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-black text-white mb-6 leading-tight">
              TAKE BACK <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-white">OUR WARD.</span>
            </h1>
            
            <p className="text-xl text-blue-100 mb-10 max-w-2xl font-medium leading-relaxed">
              Stoneclough, Prestolee, and Ringley deserve real representation.
              <br />
              Not decisions made without us.
              <br />
              <span className="text-white font-bold border-b-2 border-red-600 pb-0.5">Three issues. Real solutions. Your voice.</span>
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <Button onClick={() => scrollToSection('join')} className="bg-red-700 hover:bg-red-800 text-white px-8 py-4 rounded font-bold uppercase tracking-widest transition shadow-lg border-b-4 border-red-900">
                Support This Campaign
              </Button>
              <Button onClick={() => scrollToSection('housing')} variant="outline" className="border-2 border-blue-300 hover:border-white text-blue-100 hover:text-white px-8 py-4 rounded font-bold uppercase tracking-widest transition bg-transparent">
                See The Plan
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Issue 1: Housing & HMOs */}
      <section id="housing" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-12 items-center mb-16">
            <div className="md:w-1/2">
              <div className="inline-block p-3 bg-blue-100 rounded-full text-blue-800 mb-4">
                <Home className="w-8 h-8" />
              </div>
              <h2 className="text-4xl font-black text-blue-900 mb-6 uppercase">No More HMOs <br/><span className="text-red-700">Creeping In</span></h2>
              <p className="text-lg text-slate-700 mb-6 leading-relaxed">
                Stoneclough, Prestolee, and Ringley are small riverbank villages with a tight, historical community. But we are increasingly facing HMO conversions, density creep, and speculative landlord acquisitions.
              </p>
              <div className="bg-slate-50 border-l-4 border-red-600 p-4 mb-6">
                <p className="font-bold text-slate-800 mb-2">The Reality:</p>
                <ul className="text-sm text-slate-600 space-y-1">
                  <li>• Every HMO shifts our demographics, safety, and stability</li>
                  <li>• Local families cannot stay here</li>
                  <li>• Generations are being separated because they cannot afford to remain</li>
                  <li>• Planning ignores village identity</li>
                </ul>
              </div>
              <div className="bg-red-50 border-l-4 border-red-600 p-4 mb-6">
                <p className="font-bold text-red-900 mb-3">What We Need:</p>
                <ul className="text-slate-800 font-medium space-y-2">
                  <li>✔ Homes for local people first</li>
                  <li>✔ Family-sized housing, not investor units</li>
                  <li>✔ Community say-so over every major change</li>
                </ul>
              </div>
              <p className="text-slate-700 font-medium italic">No more decisions made without the people who live here.</p>
            </div>
            <div className="md:w-1/2">
                <div className="aspect-square bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl relative overflow-hidden border border-slate-200 shadow-xl">
                    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-30"></div>
                    <div className="absolute top-1/4 -left-12 w-96 h-12 bg-red-500 rotate-12 opacity-15 blur-xl"></div>
                    <div className="absolute bottom-1/4 -right-12 w-96 h-12 bg-blue-500 -rotate-12 opacity-15 blur-xl"></div>
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-center p-8">
                            <Home className="w-16 h-16 text-blue-800 mx-auto mb-4" />
                            <h3 className="text-2xl font-bold text-blue-900">Our Villages Decide</h3>
                            <p className="text-sm text-slate-600 mt-2">Community power over local development</p>
                        </div>
                    </div>
                </div>
            </div>
          </div>
        </div>
      </section>

      {/* Issue 2: Honest Politics */}
      <section id="politics" className="py-20 bg-slate-100 border-y border-slate-200">
        <div className="max-w-6xl mx-auto px-4">
           <div className="flex flex-col md:flex-row-reverse gap-12 items-center">
            <div className="md:w-1/2">
              <div className="inline-block p-3 bg-red-100 rounded-full text-red-700 mb-4">
                <AlertCircle className="w-8 h-8" />
              </div>
              <h2 className="text-4xl font-black text-blue-900 mb-6 uppercase">Honest, Accountable <br/><span className="text-red-700">Politics</span></h2>
              <p className="text-lg text-slate-700 mb-6 leading-relaxed">
                Kearsley Ward has three councillors, yet Stoneclough, Prestolee, and Ringley rarely receive full representation.
              </p>
              <div className="bg-red-50 border-l-4 border-red-600 p-4 mb-6">
                <p className="font-bold text-red-900 mb-3">Here is the truth residents already know:</p>
                <p className="text-slate-800 font-medium mb-3">We get nothing given to us by the council.</p>
                <p className="text-slate-700">Everything that does get done is done by volunteers. Our footpaths are clean because volunteers do it. Our community spaces are maintained because residents step up. Our improvements come from people with pride — not Town Hall.</p>
              </div>
              <div className="grid grid-cols-1 gap-4">
                <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200 flex gap-4 items-start">
                    <Users className="text-blue-600 shrink-0 mt-1 w-5 h-5" />
                    <div>
                        <h4 className="font-bold text-blue-900">Speak Directly for You</h4>
                        <p className="text-sm text-slate-600">Challenge the borough when they fail us. Insist that funding reaches our villages.</p>
                    </div>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200 flex gap-4 items-start">
                    <AlertCircle className="text-blue-600 shrink-0 mt-1 w-5 h-5" />
                    <div>
                        <h4 className="font-bold text-blue-900">Full Transparency</h4>
                        <p className="text-sm text-slate-600">Report every vote, every decision, every meeting outcome. No silence. No excuses.</p>
                    </div>
                </div>
              </div>
            </div>
            <div className="md:w-1/2">
                 <div className="bg-blue-900 text-white p-8 rounded-2xl shadow-2xl">
                    <h3 className="text-2xl font-bold mb-6 border-b border-blue-700 pb-4">Why Local Elections Matter:</h3>
                    <div className="space-y-4">
                        <div className="flex justify-between items-start">
                            <span className="font-medium">Where Money Goes</span>
                        </div>
                        <div className="w-full bg-blue-800 h-2 rounded-full"><div className="bg-red-500 h-2 rounded-full w-[95%]"></div></div>
                        
                        <div className="flex justify-between items-start mt-6">
                            <span className="font-medium">What Gets Built</span>
                        </div>
                        <div className="w-full bg-blue-800 h-2 rounded-full"><div className="bg-red-500 h-2 rounded-full w-[90%]"></div></div>

                        <div className="flex justify-between items-start mt-6">
                            <span className="font-medium">Street Safety & Services</span>
                        </div>
                        <div className="w-full bg-blue-800 h-2 rounded-full"><div className="bg-red-500 h-2 rounded-full w-[85%]"></div></div>
                    </div>
                    <p className="text-sm text-blue-300 mt-8 italic">If we don't vote, decisions are made for us. If we choose someone who fights for us, decisions are made with us.</p>
                 </div>
            </div>
          </div>
        </div>
      </section>

      {/* Issue 3: Community Protection */}
      <section id="community" className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="inline-block p-3 bg-slate-100 rounded-full text-slate-800 mb-4">
            <Shield className="w-8 h-8" />
          </div>
          <h2 className="text-4xl font-black text-blue-900 mb-6 uppercase">Protect What's Ours<br/><span className="text-red-700">Greenspace, Safety, Village Identity</span></h2>
          <p className="text-xl text-slate-600 mb-10 leading-relaxed">
            Our river, landscapes, wildlife, woods, bridges, footpaths, and local heritage are worth fighting for. But they are under pressure from reduced services, poor maintenance, antisocial impacts, and traffic displacement.
          </p>
          
          <div className="grid md:grid-cols-3 gap-6 text-left mb-12">
             <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
                <TreePine className="text-red-700 mb-3 w-7 h-7" />
                <h4 className="font-bold text-blue-900 mb-2">Secure Funding</h4>
                <p className="text-sm text-slate-600">Bring grants and support to our volunteer groups. Bring services back to the village.</p>
             </div>
             <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
                <Shield className="text-red-700 mb-3 w-7 h-7" />
                <h4 className="font-bold text-blue-900 mb-2">Protect Greenspace</h4>
                <p className="text-sm text-slate-600">Through planning and policy. Improve child-friendly infrastructure and walking routes.</p>
             </div>
             <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
                <Users className="text-red-700 mb-3 w-5 h-5" />
                <h4 className="font-bold text-blue-900 mb-2">Community-Led</h4>
                <p className="text-sm text-slate-600">Support environmental clean-ups and conservation. Champion community management of local assets.</p>
             </div>
          </div>

          <div className="bg-red-50 border-l-4 border-red-600 p-6 rounded">
            <p className="text-lg font-bold text-red-900 mb-2">Stoneclough, Prestolee, and Ringley deserve better.</p>
            <p className="text-slate-700">Not being left to fend for themselves. Our volunteers do everything they can — but they are doing it without funding, without support, and without recognition.</p>
          </div>
        </div>
      </section>

      {/* Join Section */}
      <section id="join" className="py-24 bg-blue-900 text-white">
        <div className="max-w-5xl mx-auto px-4">
          <div className="bg-white rounded-2xl shadow-2xl overflow-hidden grid md:grid-cols-2">
            
            <div className="p-10 bg-blue-950 relative overflow-hidden flex flex-col justify-center">
              <div className="absolute top-0 right-0 w-64 h-64 bg-red-600 rounded-full blur-3xl opacity-10 transform translate-x-1/2 -translate-y-1/2"></div>
              <h2 className="text-4xl font-black uppercase mb-6 relative z-10">Join the Fight.</h2>
              <p className="text-blue-200 mb-8 text-lg relative z-10">
                Your voice directs this campaign. Help build a future where the Riverside Villages are not ignored.
              </p>
              <div className="space-y-4 relative z-10">
                 <div className="flex items-center gap-3 text-blue-100">
                    <CheckCircle className="text-red-500" /> <span>Stop HMO creep and protect our character</span>
                 </div>
                 <div className="flex items-center gap-3 text-blue-100">
                    <CheckCircle className="text-red-500" /> <span>Demand honest, accountable politics</span>
                 </div>
                 <div className="flex items-center gap-3 text-blue-100">
                    <CheckCircle className="text-red-500" /> <span>Protect our greenspace and village identity</span>
                 </div>
              </div>
            </div>

            <div className="p-10 bg-white text-slate-900">
              <form onSubmit={handleSubmit} className="space-y-5">
                <h3 className="text-2xl font-bold text-blue-900 uppercase mb-4">Support This Campaign</h3>
                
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
                          <SelectItem value="Kearsley">Kearsley</SelectItem>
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
                          <SelectItem value="HMOs & Housing">HMOs & Housing</SelectItem>
                          <SelectItem value="Honest Politics">Honest Politics</SelectItem>
                          <SelectItem value="Community Protection">Community Protection</SelectItem>
                          <SelectItem value="All Three Issues">All Three Issues</SelectItem>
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
                      <SelectItem value="I want to volunteer">I want to volunteer</SelectItem>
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
            <p className="text-sm text-red-500 font-bold uppercase">Advance UK • Kearsley Ward</p>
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
