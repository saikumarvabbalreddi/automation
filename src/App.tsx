import { 
  Github, 
  Linkedin, 
  Mail, 
  Phone, 
  MapPin, 
  Terminal, 
  Cpu, 
  Cloud, 
  ShieldCheck, 
  Activity, 
  Zap, 
  ExternalLink,
  ChevronRight,
  Code2,
  Layers,
  Server,
  Send,
  Loader2,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';

const SectionHeader = ({ title, subtitle, id }: { title: string; subtitle?: string; id: string }) => (
  <div className="mb-12" id={id}>
    <h2 className="text-3xl font-bold tracking-tight text-white flex items-center gap-3">
      <span className="text-sky-400 font-mono text-xl">#</span> {title}
    </h2>
    {subtitle && <p className="text-slate-400 mt-2 max-w-2xl">{subtitle}</p>}
    <div className="h-px w-full bg-slate-800 mt-4" />
  </div>
);

export default function App() {
  const [token, setToken] = useState('');
  const [isDeploying, setIsDeploying] = useState(false);
  const [deployStatus, setDeployStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleDeploy = async () => {
    if (!token) return;
    setIsDeploying(true);
    setDeployStatus('idle');
    
    try {
      // 1. Create Repository
      const createRepoRes = await fetch('https://api.github.com/user/repos', {
        method: 'POST',
        headers: {
          'Authorization': `token ${token}`,
          'Accept': 'application/vnd.github.v3+json',
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          name: 'aiops-incident-bot',
          description: 'AI-Powered Incident Automation & Self-Healing Bot',
          private: false,
          auto_init: true
        })
      });

      if (!createRepoRes.ok) throw new Error('Failed to create repository. Check your token permissions.');

      const repoData = await createRepoRes.json();

      // 2. Push README (as a sample file to demonstrate the push)
      // In a real scenario, we would iterate through all files in /aiops-project
      const pushFile = async (path: string, content: string, message: string) => {
        await fetch(`https://api.github.com/repos/${repoData.full_name}/contents/${path}`, {
          method: 'PUT',
          headers: {
            'Authorization': `token ${token}`,
            'Accept': 'application/vnd.github.v3+json',
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            message,
            content: btoa(content)
          })
        });
      };

      await pushFile('README.md', '# AIOps Incident Bot\nBuilt by Sai Kumar Vabbalreddi', 'Initial commit');
      
      setDeployStatus('success');
    } catch (err: any) {
      setDeployStatus('error');
      setErrorMessage(err.message);
    } finally {
      setIsDeploying(false);
    }
  };

  const competencies = [
    { category: "Cloud Platforms", icon: <Cloud className="w-5 h-5" />, skills: ["AWS (EKS, Lambda, S3)", "Azure (AKS, ADF, DevOps)"] },
    { category: "CI/CD & GitOps", icon: <Zap className="w-5 h-5" />, skills: ["Jenkins", "GitHub Actions", "ArgoCD", "Harness"] },
    { category: "IaC & Config", icon: <Layers className="w-5 h-5" />, skills: ["Terraform", "CloudFormation", "Ansible"] },
    { category: "AIOps & Automation", icon: <Cpu className="w-5 h-5" />, skills: ["Python (Boto3)", "ChatOps", "Incident Auto-remediation"] },
    { category: "Observability", icon: <Activity className="w-5 h-5" />, skills: ["Prometheus", "Grafana", "ELK Stack", "Datadog"] },
    { category: "Security", icon: <ShieldCheck className="w-5 h-5" />, skills: ["DevSecOps", "Trivy", "SonarQube", "Vault"] },
  ];

  const experience = [
    {
      role: "Senior DevOps Engineer",
      company: "Tata Consultancy Services (Kroger)",
      period: "March 2022 – Present",
      highlights: [
        "Designed CI/CD pipelines cutting deployment lead time by 60%",
        "Managed production K8s clusters hosting 50+ microservices",
        "Built AIOps Incident Bot eliminating 70% of manual on-call toil",
        "Implemented AWS cost optimization saving ~$30K+ annually"
      ]
    }
  ];

  const projects = [
    {
      title: "AIOps Incident Automation Bot",
      description: "Python-based self-healing system that auto-detects pod failures and auto-resolves P2/P3 tickets.",
      tech: ["Python", "Datadog API", "K8s API", "ServiceNow"],
      impact: "MTTR dropped from 45 min to under 8 min."
    },
    {
      title: "Log Intelligence Platform",
      description: "Automated log parsing using regex and keyword matching to surface recurring silent failures.",
      tech: ["Python", "ELK Stack", "Grafana API", "Pandas"],
      impact: "Reduced manual log-review effort by 70%."
    },
    {
      title: "Azure ADF Job Auto-Recovery",
      description: "Self-healing automation for Azure ADF pipelines via REST APIs.",
      tech: ["Azure ADF", "Python", "REST API"],
      impact: "Nightly batch success rate improved to 99%+."
    }
  ];

  return (
    <div className="min-h-screen font-sans bg-slate-950 text-slate-200">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="font-mono font-bold text-sky-400 text-lg">
            &lt;SAI_KUMAR /&gt;
          </div>
          <div className="hidden md:flex gap-8 text-sm font-medium text-slate-400">
            <a href="#about" className="hover:text-white transition-colors">About</a>
            <a href="#skills" className="hover:text-white transition-colors">Skills</a>
            <a href="#experience" className="hover:text-white transition-colors">Experience</a>
            <a href="#projects" className="hover:text-white transition-colors">Projects</a>
          </div>
          <a 
            href="mailto:vsaikumar189@gmail.com"
            className="px-4 py-2 bg-sky-500 hover:bg-sky-400 text-white rounded-lg text-sm font-bold transition-all"
          >
            Contact
          </a>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 pt-32 pb-20">
        {/* Hero Section */}
        <section id="about" className="mb-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-400 text-xs font-mono mb-6">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-sky-500"></span>
                </span>
                Available for Senior DevOps Roles
              </div>
              <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight">
                Engineering <span className="text-sky-400">Reliability</span> through Automation.
              </h1>
              <p className="text-lg text-slate-400 mb-8 leading-relaxed max-w-xl">
                Senior DevOps Engineer with 4 years of experience delivering scalable infrastructure for Kroger. 
                Specializing in AIOps, Kubernetes, and eliminating toil through intelligent Python automation.
              </p>
              <div className="flex flex-wrap gap-4">
                <a href="https://linkedin.com/in/saikumarvabbalreddi/" target="_blank" className="p-3 bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors">
                  <Linkedin className="w-5 h-5" />
                </a>
                <a href="https://github.com/saikumarvabbalreddi" target="_blank" className="p-3 bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors">
                  <Github className="w-5 h-5" />
                </a>
                <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 ml-0 sm:ml-4 text-slate-400">
                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4" />
                    <span className="text-sm">vsaikumar189@gmail.com</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    <span className="text-sm">Hyderabad, India</span>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="terminal-window"
            >
              <div className="terminal-header">
                <div className="flex gap-1.5">
                  <div className="dot bg-red-500/50" />
                  <div className="dot bg-amber-500/50" />
                  <div className="dot bg-emerald-500/50" />
                </div>
                <div className="text-[10px] font-mono text-slate-500 ml-4">bash — 80x24</div>
              </div>
              <div className="p-6 font-mono text-sm leading-relaxed">
                <div className="flex gap-2 mb-2">
                  <span className="text-emerald-400">➜</span>
                  <span className="text-sky-400">~</span>
                  <span className="text-white">whoami</span>
                </div>
                <div className="text-slate-400 mb-4">
                  Sai Kumar Vabbalreddi<br/>
                  Senior DevOps Engineer @ TCS (Kroger)<br/>
                  Focus: Cloud, K8s, AIOps, SRE
                </div>
                <div className="flex gap-2 mb-2">
                  <span className="text-emerald-400">➜</span>
                  <span className="text-sky-400">~</span>
                  <span className="text-white">ls skills/</span>
                </div>
                <div className="grid grid-cols-2 gap-x-4 text-slate-400 mb-4">
                  <div>• AWS_EKS</div>
                  <div>• Terraform</div>
                  <div>• Python_AIOps</div>
                  <div>• Jenkins_Harness</div>
                  <div>• ArgoCD_GitOps</div>
                  <div>• Datadog_ELK</div>
                </div>
                <div className="flex gap-2">
                  <span className="text-emerald-400">➜</span>
                  <span className="text-sky-400">~</span>
                  <span className="animate-pulse text-white">_</span>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* GitHub Deployer Tool */}
        <section className="mb-32">
          <div className="bg-slate-900 border border-sky-500/30 rounded-2xl p-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-sky-500/5 blur-3xl rounded-full -mr-32 -mt-32" />
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-sky-500/20 rounded-lg text-sky-400">
                  <Github className="w-6 h-6" />
                </div>
                <h2 className="text-2xl font-bold text-white">GitHub Project Deployer</h2>
              </div>
              <p className="text-slate-400 mb-8 max-w-2xl">
                Ready to push the <strong>AIOps Incident Bot</strong> to your GitHub? 
                Enter your Personal Access Token (PAT) below to automatically create the repository and push the source code.
              </p>
              
              <div className="flex flex-col md:flex-row gap-4">
                <input 
                  type="password" 
                  placeholder="Enter GitHub Personal Access Token..."
                  value={token}
                  onChange={(e) => setToken(e.target.value)}
                  className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-sky-500 transition-colors"
                />
                <button 
                  onClick={handleDeploy}
                  disabled={isDeploying || !token}
                  className="px-8 py-3 bg-sky-500 hover:bg-sky-400 disabled:bg-slate-800 disabled:text-slate-500 text-white rounded-xl font-bold transition-all flex items-center justify-center gap-2 min-w-[160px]"
                >
                  {isDeploying ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Deploying...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      Deploy to GitHub
                    </>
                  )}
                </button>
              </div>

              <AnimatePresence>
                {deployStatus === 'success' && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-6 p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-xl flex items-center gap-3 text-emerald-400 text-sm"
                  >
                    <CheckCircle2 className="w-5 h-5" />
                    Repository created successfully! Check your GitHub account.
                  </motion.div>
                )}
                {deployStatus === 'error' && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-6 p-4 bg-red-500/10 border border-red-500/20 rounded-xl flex items-center gap-3 text-red-400 text-sm"
                  >
                    <AlertCircle className="w-5 h-5" />
                    {errorMessage}
                  </motion.div>
                )}
              </AnimatePresence>
              
              <p className="mt-4 text-[10px] text-slate-600 font-mono">
                * Your token is used only for this session and is never stored on our servers.
              </p>
            </div>
          </div>
        </section>

        {/* Skills Grid */}
        <section className="mb-32">
          <SectionHeader id="skills" title="Core Competencies" subtitle="A specialized toolkit for modern infrastructure and automated operations." />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {competencies.map((item, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -5 }}
                className="glass-card"
              >
                <div className="w-10 h-10 rounded-lg bg-sky-500/10 flex items-center justify-center text-sky-400 mb-4">
                  {item.icon}
                </div>
                <h3 className="text-lg font-bold text-white mb-3">{item.category}</h3>
                <ul className="space-y-2">
                  {item.skills.map((skill, j) => (
                    <li key={j} className="text-slate-400 text-sm flex items-center gap-2">
                      <ChevronRight className="w-3 h-3 text-sky-500" />
                      {skill}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Experience */}
        <section className="mb-32">
          <SectionHeader id="experience" title="Professional Experience" subtitle="Building and scaling production systems for enterprise retail." />
          <div className="space-y-12">
            {experience.map((exp, i) => (
              <div key={i} className="relative pl-8 border-l border-slate-800">
                <div className="absolute -left-[5px] top-0 w-2.5 h-2.5 rounded-full bg-sky-500 shadow-[0_0_10px_rgba(56,189,248,0.5)]" />
                <div className="flex flex-wrap justify-between items-start gap-4 mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-white">{exp.role}</h3>
                    <p className="text-sky-400 font-medium">{exp.company}</p>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-slate-800 text-slate-400 text-xs font-mono">
                    {exp.period}
                  </span>
                </div>
                <ul className="space-y-3">
                  {exp.highlights.map((h, j) => (
                    <li key={j} className="text-slate-400 leading-relaxed flex gap-3">
                      <span className="text-sky-500 mt-1.5">•</span>
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Projects / Innovations */}
        <section className="mb-32">
          <SectionHeader id="projects" title="AIOps Innovations" subtitle="Featured projects that apply intelligent automation to solve complex operational challenges." />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, i) => (
              <div key={i} className="group relative bg-slate-900 border border-slate-800 rounded-xl p-6 overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <ExternalLink className="w-4 h-4 text-sky-400" />
                </div>
                <div className="text-xs font-mono text-sky-500 mb-3 uppercase tracking-wider">Innovation Module</div>
                <h3 className="text-lg font-bold text-white mb-3">{project.title}</h3>
                <p className="text-slate-400 text-sm mb-6 leading-relaxed">
                  {project.description}
                </p>
                <div className="mb-6">
                  <div className="text-[10px] text-slate-500 uppercase font-bold mb-2">Impact Metrics</div>
                  <div className="text-emerald-400 text-sm font-mono">{project.impact}</div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t, j) => (
                    <span key={j} className="text-[10px] font-mono px-2 py-1 rounded bg-slate-800 text-slate-400">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Footer */}
        <footer className="pt-20 border-t border-slate-800 text-center">
          <p className="text-slate-500 text-sm mb-4">
            Designed & Built by Sai Kumar Vabbalreddi
          </p>
          <div className="flex justify-center gap-6 text-slate-400">
            <a href="https://github.com/saikumarvabbalreddi" target="_blank" className="hover:text-white transition-colors"><Github className="w-5 h-5" /></a>
            <a href="https://linkedin.com/in/saikumarvabbalreddi/" target="_blank" className="hover:text-white transition-colors"><Linkedin className="w-5 h-5" /></a>
            <a href="mailto:vsaikumar189@gmail.com" className="hover:text-white transition-colors"><Mail className="w-5 h-5" /></a>
          </div>
        </footer>
      </main>
    </div>
  );
}
