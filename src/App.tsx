/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import SubscriptionCalendar from "./SubscriptionCalendar";
import { motion, AnimatePresence, MotionConfig } from "motion/react";
import { 
  Github, 
  Linkedin, 
  Mail, 
  Cloud, 
  Code2, 
  Database, 
  Layout, 
  Server, 
  Cpu, 
  Award,
  Briefcase,
  MapPin,
  Phone,
  Download,
  Sun,
  Moon,
  Zap,
  Layers,
  Activity,
  Wind
} from "lucide-react";

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function App() {
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("theme");
      return saved ? saved === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
    }
    return false;
  });

  useEffect(() => {
    localStorage.setItem("theme", isDark ? "dark" : "light");
  }, [isDark]);

  const [isSubscriptions, setIsSubscriptions] = useState(
    () => typeof window !== "undefined" && window.location.hash.startsWith("#/subscriptions")
  );
  useEffect(() => {
    const onHash = () => {
      const subs = window.location.hash.startsWith("#/subscriptions");
      setIsSubscriptions(subs);
      if (subs) {
        window.scrollTo({ top: 0 });
      } else if (window.location.hash.length > 1) {
        const id = window.location.hash.slice(1);
        setTimeout(() => document.getElementById(id)?.scrollIntoView(), 50);
      }
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const skills = [
    { name: "Python", category: "Language", icon: <Code2 className="w-4 h-4" /> },
    { name: "SQL", category: "Language", icon: <Database className="w-4 h-4" /> },
    { name: "AWS", category: "Cloud", icon: <Cloud className="w-4 h-4" /> },
    { name: "Power BI", category: "BI", icon: <Zap className="w-4 h-4" /> },
    { name: "Airflow", category: "Orchestration", icon: <Wind className="w-4 h-4" /> },
    { name: "Kafka", category: "Streaming", icon: <Activity className="w-4 h-4" /> },
    { name: "Splunk", category: "Security Data", icon: <Activity className="w-4 h-4" /> },
    { name: "Cribl", category: "Log Pipelines", icon: <Layers className="w-4 h-4" /> },
    { name: "Snowflake", category: "Warehouse", icon: <Layers className="w-4 h-4" /> },
    { name: "Terraform", category: "IaC", icon: <Server className="w-4 h-4" /> },
    { name: "Docker", category: "DevOps", icon: <Cpu className="w-4 h-4" /> },
    { name: "Kubernetes", category: "DevOps", icon: <Server className="w-4 h-4" /> },
  ];

  const projects = [
    {
      title: "Subscription Calendar",
      description: "A live tool on this site: every subscription renewal on one spiral calendar, with monthly totals and upcoming renewals. Data stays in your browser.",
      tech: ["React", "TypeScript", "localStorage"],
      link: "#/subscriptions",
      type: "Live Tool"
    },
    {
      title: "ETL Pipeline Architecture",
      description: "Designed and implemented a scalable ETL pipeline using AWS Glue, S3, and Redshift for large-scale data processing.",
      tech: ["AWS Glue", "S3", "Redshift", "Python"],
      link: "#",
      type: "Data Engineering"
    },
    {
      title: "WellWise Data Engine",
      description: "Backend data engine for a health app, processing real-time user metrics and generating personalized insights.",
      tech: ["Lambda", "DynamoDB", "API Gateway", "AWS"],
      link: "#",
      type: "Backend & Data"
    },
    {
      title: "Real-time Analytics Dashboard",
      description: "Streaming data platform using Kafka and Spark Streaming to visualize live business metrics.",
      tech: ["Kafka", "Spark", "React", "D3.js"],
      link: "#",
      type: "Streaming"
    },
    {
      title: "Cloud Infrastructure Automation",
      description: "Automated deployment of data lakes and warehouses using Terraform and CloudFormation.",
      tech: ["Terraform", "CloudFormation", "AWS"],
      link: "#",
      type: "DevOps"
    },
    {
      title: "QR Menu Analytics",
      description: "Data collection and reporting system for digital menus, providing cafes with customer behavior insights.",
      tech: ["Node.js", "PostgreSQL", "AWS"],
      link: "#",
      type: "Data Analytics"
    }
  ];

  const certifications = [
    "AWS DevOps Engineer — Global Knowledge / MCIT",
    "AWS SysOps Administrator — SAFCP",
    "Data Engineering Professional — DataCamp",
    "Data Engineering Certification — BMI",
    "Project Management Professional (PMP)",
    "Web Development Certification — University of Michigan",
    "Oracle Cloud Infrastructure (OCI) Foundations Associate",
    "CDMP (Certified Data Management Professional) — exam upcoming / in preparation"
  ];

  return (
    <MotionConfig reducedMotion="user">
    <div className={`min-h-screen transition-colors duration-500 font-sans selection:bg-indigo-500/30 selection:text-indigo-600 ${isDark ? "bg-zinc-950 text-zinc-300" : "bg-zinc-50 text-zinc-600"}`}>
      {/* Background Gradients */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className={`absolute -top-[10%] -left-[10%] w-[40%] h-[40%] blur-[120px] rounded-full transition-opacity duration-1000 ${isDark ? "bg-indigo-500/10 opacity-30" : "bg-indigo-500/5 opacity-50"}`} />
        <div className={`absolute top-[20%] -right-[10%] w-[30%] h-[30%] blur-[120px] rounded-full transition-opacity duration-1000 ${isDark ? "bg-blue-500/10 opacity-30" : "bg-blue-500/5 opacity-50"}`} />
      </div>

      <main id="content" className="relative max-w-5xl mx-auto px-6 pt-28 pb-20 lg:pt-36 lg:pb-32">
        {/* Navigation / Theme Toggle */}
        <header className={`fixed top-0 inset-x-0 z-50 backdrop-blur-md border-b transition-colors duration-500 ${isDark ? "bg-zinc-950/80 border-zinc-900" : "bg-zinc-50/80 border-zinc-200"}`}>
          <nav aria-label="Primary" className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
            <a href="#top" className={`font-semibold tracking-tight transition-colors ${isDark ? "text-white" : "text-zinc-900"}`}>Nawaf Alsoliae</a>
            <div className={`hidden md:flex items-center gap-6 text-sm transition-colors ${isDark ? "text-zinc-400" : "text-zinc-600"}`}>
              <a className="hover:text-indigo-500 transition-colors" href="#skills">Skills</a>
              <a className="hover:text-indigo-500 transition-colors" href="#experience">Experience</a>
              <a className="hover:text-indigo-500 transition-colors" href="#projects">Projects</a>
              <a className="hover:text-indigo-500 transition-colors" href="#credentials">Credentials</a>
              <a className="hover:text-indigo-500 transition-colors" href="#/subscriptions">Subscriptions</a>
              <a className="hover:text-indigo-500 transition-colors" href="mailto:yaanawaf@gmail.com">Contact</a>
            </div>
          <motion.button
            whileHover={{ scale: 1.1, rotate: 15 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsDark(!isDark)}
            aria-label="Toggle dark mode"
            className={`p-3 rounded-2xl border transition-all shadow-lg ${isDark ? "bg-zinc-900 border-zinc-800 text-yellow-400 shadow-indigo-500/10" : "bg-white border-zinc-200 text-zinc-900 shadow-zinc-200/50"}`}
          >
            <AnimatePresence mode="wait">
              {isDark ? (
                <motion.div
                  key="sun"
                  initial={{ opacity: 0, rotate: -90 }}
                  animate={{ opacity: 1, rotate: 0 }}
                  exit={{ opacity: 0, rotate: 90 }}
                >
                  <Sun className="w-5 h-5" />
                </motion.div>
              ) : (
                <motion.div
                  key="moon"
                  initial={{ opacity: 0, rotate: -90 }}
                  animate={{ opacity: 1, rotate: 0 }}
                  exit={{ opacity: 0, rotate: 90 }}
                >
                  <Moon className="w-5 h-5" />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>
          </nav>
        </header>

        {isSubscriptions ? (
          <SubscriptionCalendar isDark={isDark} />
        ) : (
        <>
        {/* Hero Section */}
        <motion.section
          id="top"
          initial="initial"
          animate="animate"
          variants={staggerContainer}
          className="mb-24 scroll-mt-28"
        >
          <motion.div 
            variants={fadeIn} 
            className={`flex items-center gap-2 font-mono text-sm mb-4 ${isDark ? "text-indigo-400" : "text-indigo-600"}`}
          >
            <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
            Specializing in Data Engineering & Cloud Infrastructure
          </motion.div>
          
          <motion.h1 
            variants={fadeIn}
            className={`text-5xl md:text-7xl font-bold tracking-tight mb-6 transition-colors duration-500 ${isDark ? "text-white" : "text-zinc-900"}`}
          >
            Nawaf Nabeel <br />
            <span className={isDark ? "text-zinc-400" : "text-zinc-500"}>Alsoliae</span>
          </motion.h1>

          <motion.p 
            variants={fadeIn}
            className={`text-lg md:text-xl max-w-2xl leading-relaxed mb-8 transition-colors duration-500 ${isDark ? "text-zinc-300" : "text-zinc-600"}`}
          >
            Data Engineer & Cloud Architect. Building robust <span className={`font-medium ${isDark ? "text-white" : "text-zinc-900"}`}>data pipelines</span> and 
            scalable cloud infrastructure to turn raw data into actionable insights.
          </motion.p>

          <motion.div variants={fadeIn} className="flex flex-wrap gap-4">
            <motion.a 
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              href="mailto:yaanawaf@gmail.com"
              className={`px-6 py-3 font-medium rounded-full transition-all shadow-lg flex items-center gap-2 ${isDark ? "bg-white text-black hover:bg-zinc-200 shadow-white/5" : "bg-zinc-900 text-white hover:bg-zinc-800 shadow-zinc-900/20"}`}
            >
              <Mail className="w-4 h-4" />
              Get in touch
            </motion.a>
<motion.a
  whileHover={{ scale: 1.05, y: -2 }}
  whileTap={{ scale: 0.95 }}
  href="https://wa.me/966532002001"
  target="_blank"
  rel="noopener noreferrer"
  className={`px-6 py-3 font-medium rounded-full transition-all shadow-lg flex items-center gap-2 bg-[#128C4B] text-white hover:bg-[#0F7A3E]`}
>
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
  WhatsApp
</motion.a>

            <motion.a 
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              href="/Nawaf-Alsoliae-CV.pdf" download="Nawaf-Alsoliae-CV.pdf"
              className={`px-6 py-3 border font-medium rounded-full transition-all shadow-sm flex items-center gap-2 ${isDark ? "bg-zinc-900 text-white border-zinc-800 hover:bg-zinc-800" : "bg-white text-zinc-900 border-zinc-200 hover:bg-zinc-50"}`}
            >
              <Download className="w-4 h-4" />
              Download CV
            </motion.a>
            <div className="flex gap-2">
              <motion.a 
                whileHover={{ scale: 1.1, rotate: -5 }}
                whileTap={{ scale: 0.9 }}
                aria-label="LinkedIn profile"
                href="https://linkedin.com/in/nawaf-alsoliae" 
                target="_blank" 
                rel="noopener noreferrer" 
                className={`p-3 border rounded-full transition-all shadow-sm ${isDark ? "bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-white" : "bg-white border-zinc-200 text-zinc-600 hover:text-zinc-900"}`}
              >
                <Linkedin className="w-5 h-5" />
              </motion.a>
              <motion.a 
                whileHover={{ scale: 1.1, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
                aria-label="GitHub profile"
                href="https://github.com/nawafsoli" 
                target="_blank" 
                rel="noopener noreferrer" 
                className={`p-3 border rounded-full transition-all shadow-sm ${isDark ? "bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-white" : "bg-white border-zinc-200 text-zinc-600 hover:text-zinc-900"}`}
              >
                <Github className="w-5 h-5" />
              </motion.a>
            </div>
          </motion.div>
        </motion.section>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Technical Arsenal - Bento Style */}
          <motion.section 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            id="skills"
            className={`md:col-span-8 scroll-mt-24 border rounded-3xl p-8 shadow-sm transition-colors duration-500 ${isDark ? "bg-zinc-900/50 border-zinc-800 shadow-indigo-500/5" : "bg-white border-zinc-200 shadow-zinc-200/50"}`}
          >
            <div className="flex items-center gap-2 mb-8">
              <Cpu className={`w-5 h-5 ${isDark ? "text-indigo-400" : "text-indigo-600"}`} />
              <h2 className={`text-xl font-semibold transition-colors duration-500 ${isDark ? "text-white" : "text-zinc-900"}`}>Technical Skills</h2>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {skills.map((skill, idx) => (
                <motion.div 
                  key={skill.name}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.05 }}
                  whileHover={{ y: -5, scale: 1.02 }}
                  className={`group p-4 border rounded-2xl transition-all duration-300 ${isDark ? "bg-zinc-900 border-zinc-800 hover:border-indigo-500/50" : "bg-zinc-50 border-zinc-100 hover:border-indigo-200 hover:shadow-md hover:shadow-indigo-500/5"}`}
                >
                  <div className={`transition-colors mb-2 ${isDark ? "text-zinc-500 group-hover:text-indigo-400" : "text-zinc-400 group-hover:text-indigo-600"}`}>
                    {skill.icon}
                  </div>
                  <div className={`text-sm font-medium transition-colors ${isDark ? "text-zinc-300 group-hover:text-white" : "text-zinc-600 group-hover:text-zinc-900"}`}>
                    {skill.name}
                  </div>
                  <div className={`text-[10px] uppercase tracking-wider mt-1 transition-colors ${isDark ? "text-zinc-400 group-hover:text-zinc-300" : "text-zinc-500 group-hover:text-zinc-600"}`}>
                    {skill.category}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* Quick Info */}
          <motion.section 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="md:col-span-4 bg-indigo-600 rounded-3xl p-8 text-white flex flex-col justify-between shadow-xl shadow-indigo-600/20"
          >
            <div>
              <h2 className="text-2xl font-bold mb-4">Based in Riyadh</h2>
              <p className="text-indigo-50 text-sm leading-relaxed">
                Currently SOC at SDAIA via sirar by stc, working with Splunk and Cribl. Open to opportunities in Data Engineering, Cloud Architecture, and DevOps.
              </p>
            </div>
            <div className="space-y-3 mt-8">
              <div className="flex items-center gap-3 text-sm">
                <MapPin className="w-4 h-4 text-indigo-200" />
                Riyadh, Saudi Arabia
              </div>
              <a href="tel:+966532002001" className="flex items-center gap-3 text-sm hover:underline">
                <Phone className="w-4 h-4 text-indigo-200" />
                +966 53 200 2001
              </a>
              <a href="mailto:yaanawaf@gmail.com" className="flex items-center gap-3 text-sm hover:underline">
                <Mail className="w-4 h-4 text-indigo-200" />
                yaanawaf@gmail.com
              </a>
            </div>
          </motion.section>


          {/* Experience */}
          <motion.section
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            id="experience"
            className="md:col-span-12 scroll-mt-24 grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            <div className="md:col-span-3 flex items-center gap-2 mt-4 mb-2">
              <Briefcase className={`w-5 h-5 ${isDark ? "text-indigo-400" : "text-indigo-600"}`} />
              <h2 className={`text-xl font-semibold transition-colors duration-500 ${isDark ? "text-white" : "text-zinc-900"}`}>Experience</h2>
            </div>
            {[
              {
                role: "SOC",
                org: "sirar by stc (SDAIA)",
                period: "November 2026 – Present",
                points: [
                  "Monitor and investigate security alerts in Splunk as part of SOC operations for SDAIA.",
                  "Build and route log pipelines in Cribl, supporting reliable ingestion of security data into Splunk."
                ]
              },
              {
                role: "Basis Developer",
                org: "Kaar Tech (SAMI)",
                period: "December 2025 – November 2026",
                points: [
                  "Support Basis development activities for an ERP project.",
                  "Resolve support tickets and assist the IT team with Basis-related issues."
                ]
              },
              {
                role: "IT Consultant",
                org: "Kaar Tech (NCGR)",
                period: "April 2025 – December 2025",
                points: [
                  "Contributed to building a new ERP system for the Ministry of Finance.",
                  "Supported QA activities for a new e-auction project."
                ]
              }
            ].map((job) => (
              <div
                key={job.role + job.org}
                className={`p-6 border rounded-3xl transition-colors duration-500 ${isDark ? "bg-zinc-900/50 border-zinc-800" : "bg-white border-zinc-200 shadow-sm shadow-zinc-200/50"}`}
              >
                <div className={`text-[10px] uppercase tracking-widest font-bold mb-3 ${isDark ? "text-indigo-400" : "text-indigo-600"}`}>{job.period}</div>
                <h3 className={`text-lg font-semibold transition-colors ${isDark ? "text-white" : "text-zinc-900"}`}>{job.role}</h3>
                <div className={`text-sm mb-4 transition-colors ${isDark ? "text-zinc-400" : "text-zinc-500"}`}>{job.org}</div>
                <ul className={`text-sm space-y-2 list-disc pl-5 transition-colors ${isDark ? "text-zinc-400" : "text-zinc-500"}`}>
                  {job.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            ))}
          </motion.section>

          {/* Selected Projects */}
          <motion.section 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            id="projects"
            className="md:col-span-12 scroll-mt-24 grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            <div className="md:col-span-3 flex items-center gap-2 mt-4 mb-2">
              <Code2 className={`w-5 h-5 ${isDark ? "text-indigo-400" : "text-indigo-600"}`} />
              <h2 className={`text-xl font-semibold transition-colors duration-500 ${isDark ? "text-white" : "text-zinc-900"}`}>Selected Projects</h2>
            </div>
            {projects.map((project, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ y: -8 }}
                className={`group p-6 border rounded-3xl transition-all duration-300 ${isDark ? "bg-zinc-900/50 border-zinc-800 hover:border-indigo-500/30 hover:shadow-xl hover:shadow-indigo-500/5" : "bg-white border-zinc-200 hover:border-indigo-300 hover:shadow-xl hover:shadow-indigo-500/5"}`}
              >
                <div className="flex justify-between items-start mb-4">
                  <div className={`text-[10px] uppercase tracking-widest font-bold ${isDark ? "text-indigo-400" : "text-indigo-600"}`}>
                    {project.type}
                  </div>
                </div>
                <h3 className={`text-lg font-semibold mb-2 transition-colors ${isDark ? "text-white" : "text-zinc-900"}`}>
                    {project.link !== "#" ? (
                      <a href={project.link} className="hover:text-indigo-500 transition-colors">{project.title} →</a>
                    ) : (
                      project.title
                    )}
                  </h3>
                <p className={`text-sm mb-6 transition-colors ${isDark ? "text-zinc-400" : "text-zinc-500"}`}>
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map(t => (
                    <span key={t} className={`px-2 py-1 border rounded-md text-[10px] transition-colors ${isDark ? "bg-zinc-950 border-zinc-800 text-zinc-500" : "bg-zinc-50 border-zinc-100 text-zinc-500"}`}>
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.section>

          {/* Credentials */}
          <motion.section 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            id="credentials"
            className={`md:col-span-12 scroll-mt-24 border rounded-3xl p-8 shadow-sm transition-colors duration-500 ${isDark ? "bg-zinc-900/50 border-zinc-800 shadow-indigo-500/5" : "bg-white border-zinc-200 shadow-zinc-200/50"}`}
          >
            <div className="flex items-center gap-2 mb-8">
              <Award className={`w-5 h-5 ${isDark ? "text-indigo-400" : "text-indigo-600"}`} />
              <h2 className={`text-xl font-semibold transition-colors duration-500 ${isDark ? "text-white" : "text-zinc-900"}`}>Professional Credentials</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {certifications.map((cert, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.05 }}
                  whileHover={{ x: 5 }}
                  className={`flex items-center gap-3 p-4 border rounded-2xl group transition-all duration-300 ${isDark ? "bg-zinc-900 border-zinc-800 hover:border-indigo-500/30" : "bg-zinc-50 border-zinc-100 hover:border-indigo-200"}`}
                >
                  <div className={`w-8 h-8 rounded-xl flex items-center justify-center transition-all ${isDark ? "bg-indigo-500/10 text-indigo-400 group-hover:bg-indigo-500 group-hover:text-white" : "bg-indigo-500/10 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white"}`}>
                    <Award className="w-4 h-4" />
                  </div>
                  <span className={`text-sm transition-colors ${isDark ? "text-zinc-300 group-hover:text-white" : "text-zinc-600 group-hover:text-zinc-900"}`}>{cert}</span>
                </motion.div>
              ))}
            </div>
          </motion.section>
        </div>

        </>
        )}

        {/* Footer */}
        <footer className={`mt-32 pt-8 border-t flex flex-col md:flex-row justify-between items-center gap-6 text-sm transition-colors duration-500 ${isDark ? "border-zinc-900 text-zinc-400" : "border-zinc-200 text-zinc-500"}`}>
          <div>© 2026 Nawaf Alsoliae. All rights reserved.</div>
          <div className="flex gap-6">
            <motion.a whileHover={{ color: isDark ? "#fff" : "#000" }} href="mailto:yaanawaf@gmail.com">Email</motion.a>
            <motion.a whileHover={{ color: isDark ? "#fff" : "#000" }} href="https://linkedin.com/in/nawaf-alsoliae">LinkedIn</motion.a>
            <motion.a whileHover={{ color: isDark ? "#fff" : "#000" }} href="/Nawaf-Alsoliae-CV.pdf" download="Nawaf-Alsoliae-CV.pdf">Resume</motion.a>
          </div>
        </footer>
      </main>
    </div>
    </MotionConfig>
  );
}

