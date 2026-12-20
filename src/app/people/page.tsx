"use client";

import Nav from "@/components/dom/Nav";
import Footer from "@/components/dom/Footer";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { FaLinkedin } from "react-icons/fa";
import { Mail, Sparkles, Shield, UserCheck } from "lucide-react";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { motion } from "framer-motion";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const faculty = [
 {
    name: "Dr. Rakesh Kumar",
    role: "Branch Counsellor",
    bio: "Mentoring leadership while ensuring alignment with academic and professional standards.",
    image: "/rakesh.jpeg",
    linkedin: "https://www.linkedin.com/in/dr-rakesh-kumar-01534834/",
    email: "rakesh.e8623@cumail.in"
  },
  {
    name: "Dr. Richa Sharma",
    role: "Faculty Advisor",
    bio: "Providing guidance, mentorship, and strategic direction to support student growth and excellence.",
    image: "/Richa mam.jpeg",
    linkedin: "https://in.linkedin.com/in/dr-richa-sharma-0779146b?utm_source=chatgpt.com",
    email: "richa.e5774@cumail.in"
  },
];

const team = [
  {
    name: "Yash Sharma",
    role: "Mentor",
    bio: "Guiding the chapter's leadership with experience, strategic insight, and mentorship to turn ideas into lasting impact.",
    image: "/yash.jpeg",
    linkedin: "https://www.linkedin.com/in/sharmayash2805/",
    email: "yashrgp@gmail.com"
  },
  {
    name: "Laxmi Abhinaya Chunchu",
    role: "Chair Person",
    bio: "Leading IEEE CIS CUSB with vision, collaboration, and next-gen innovation—turning ideas into impact.",
    image: "/Chunchun Luxmi Abhinaya.jpeg",
    linkedin: "https://www.linkedin.com/in/laxmi-abhinaya-ch-7b1773302",
    email: "abhinayach643@gmail.com",
    imagePosition: "top"
  },
  {
    name: "Bhavya",
    role: "Vice Chair Person",
    bio: "Supporting the chapter's vision with strong execution while fostering cross-team collaboration and growth.",
    image: "/bhavya.jpeg",
    linkedin: "http://linkedin.com/in/bhavya-bhugra-a84177386",
    email: "bhavyabhugra28@gmail.com",
    imagePosition: "center"
  },

  {
    name: "Anurag Kumar Shaw",
    role: "Secretary (General)",
    bio: "Ensuring smooth coordination, clear communication, and efficient execution across all chapter responsibilities.",
    image: "/Anurah Shaw.jpeg",
    linkedin: "https://www.linkedin.com/in/anurag-shaw-420909382",
    email: "anuragshaw0057@gmail.com",
    imagePosition: "top"
  },
  {
    name: "Shivansh Pandey",
    role: "Secretary (operations)",
    bio: "Streamlining day-to-day chapter operations, logistics, and workflows to keep every initiative running seamlessly.",
    image: "/shivansh2.jpeg",
    linkedin: "https://www.linkedin.com/in/shivansh-pandey-468244353",
    email: "shivansh682.pandey@gmail.com",
    imagePosition: "top"
  },
  {
    name: "Paras Thakur",
    role: "Joint - Secretary",
    bio: "Focused on teamwork, organization, and timely execution in support of all secretarial responsibilities.",
    image: "/paras.jpeg",
    linkedin: "https://www.linkedin.com/in/paras--thakur/",
    email: "sharas835@gmail.com",
    imagePosition: "0% center",
    imageZoom: 1.0
  },
  {
    name: "Angadveer Singh Deol",
    role: "Web Master",
    bio: "Designing, building, and maintaining the chapter's web presence with clean engineering and creative precision.",
    image: "/angad-main.jpeg",
    linkedin: "https://www.linkedin.com/in/angadveer-singh-deol-9b8b172b2/",
    email: "angaddeol11@gmail.com"
  },
  {
    name: "Yash Baranwal",
    role: "Tech Lead",
    bio: "Driving technical excellence and innovation while building solutions that empower the chapter's growth.",
    image: "/yashb.jpeg",
    linkedin: "https://www.linkedin.com/in/yash-baranwal-b5a149377/",
    email: "yashbaranwal377@gmail.com",
    imagePosition: "center"
  },
  {
    name: "Tanishka",
    role: "Treasurer",
    bio: "Dedicated to managing finances with precision, ensuring transparency, and fostering sustainable chapter growth.",
    image: "/tanishka.jpeg",
    linkedin: "https://www.linkedin.com/in/tanishka-chahal-bba561375/",
    email: "tanishkachahal79@gmail.com",
    imagePosition: "center"
  },
  {
    name: "Vidushi Mehrotra",
    role: "Event Coordinator",
    bio: "Skilled in planning, coordinating, and executing events with precision and attention to detail.",
    image: "/vidhushi.jpeg",
    linkedin: "https://www.linkedin.com/in/vidushi-mehrotra-2b026b274?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    email: "vidushim20092007@gmail.com",
    imagePosition: "center"
  },
  {
    name: "Lakshika kahrana",
    role: "Head of media",
    bio: "Overseeing media operations and storytelling while shaping a strong and consistent visual identity.",
    image: "/Lakshika.jpeg",
    linkedin: "https://www.linkedin.com/in/lakshika-kahrana-9ab6bb457?utm_source=share_via&utm_content=profile&utm_medium=member_ios",
    email: "lakshikakahrana@gmail.com",
    imagePosition: "center"
  },
  {
    name: "Raghav Raj",
    role: "Content & editorial lead",
    bio: "Crafting compelling narratives, articles, and editorial content that amplify the chapter's voice and initiatives.",
    image: "/blank.png", // Raghav image
    linkedin: "https://www.linkedin.com/", // to be filled
    email: "26bcs10777@cuchd.in",
    imagePosition: "center"
  },
  {
    name: "Kartik yadav",
    role: "Membership Executive",
    bio: "Expanding the IEEE CIS community by welcoming new members, driving engagement, and supporting chapter growth.",
    image: "/Kartik.jpeg",
    linkedin: "https://www.linkedin.com/in/kartik-020a70376?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    email: "kartikrao0326@gmail.com",
    imagePosition: "center"
  },
  {
    name: "Lakshay Singh Shekhawat",
    role: "Graphic Designer",
    bio: "Creating visually striking graphics, posters, and brand assets that bring the chapter's events and ideas to life.",
    image: "/blank.png", // Lakshay image
    linkedin: "https://www.linkedin.com/in/lakshay-singh02/",
    email: "lakshaysinghshekhawat1234@gmail.com",
    imagePosition: "center"
  },
  {
    name: "Animesh singh visen",
    role: "Project Lead",
    bio: "Guiding hands-on technical projects from ideation to delivery, turning innovative concepts into real-world builds.",
    image: "/Animesh.jpeg",
    linkedin: "https://www.linkedin.com/in/asv1207/",
    email: "visen010@gmail.com",
    imagePosition: "center"
  }
];

const PersonCard = ({ person, className = "" }: { person: any; className?: string }) => {
  return (
    <SpotlightCard
      glowHue={205}
      spotSize={260}
      borderSize={2}
      className={`gsap-reveal-card rounded-3xl overflow-hidden group transition-all duration-500 flex flex-col h-full bg-white border border-slate-200/90 shadow-md hover:shadow-xl ${className}`}
    >
      {/* Top Side: Photo */}
      <div className="relative h-72 w-full shrink-0 bg-slate-100 overflow-hidden">
        <img
          src={person.image}
          alt={person.name}
          style={{
            objectPosition: person.imagePosition || 'center',
            transform: person.imageZoom ? `scale(${person.imageZoom})` : undefined
          }}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108 group-hover:brightness-95"
          onError={(e) => { e.currentTarget.src = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face" }}
        />
        {/* Hover overlay with social links */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6">
          <div className="flex gap-3 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
            {person.linkedin && (
              <a
                href={person.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md border border-white/40 flex items-center justify-center text-white hover:bg-primary hover:scale-110 transition-all shadow-md"
                aria-label={`${person.name} LinkedIn`}
              >
                <FaLinkedin size={18} />
              </a>
            )}
            {person.email && (
              <a
                href={`mailto:${person.email}`}
                className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md border border-white/40 flex items-center justify-center text-white hover:bg-primary hover:scale-110 transition-all shadow-md"
                aria-label={`Email ${person.name}`}
              >
                <Mail size={18} />
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Side: Info */}
      <div className="p-6 flex flex-col flex-1 bg-white">
        <h3 className="text-xl font-bold mb-1 tracking-tight text-slate-900 group-hover:text-primary transition-colors">
          {person.name}
        </h3>
        <p className="text-primary text-xs font-bold uppercase tracking-widest mb-3 font-mono">
          {person.role}
        </p>
        <p className="text-slate-600 text-xs md:text-sm leading-relaxed flex-1">
          {person.bio}
        </p>
      </div>
    </SpotlightCard>
  );
};

export default function People() {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.fromTo(".gsap-hero-title",
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 0.9, ease: "power3.out" }
    );
    gsap.fromTo(".gsap-hero-subtitle",
      { opacity: 0, y: 24 },
      { opacity: 1, y: 0, duration: 0.9, delay: 0.2, ease: "power3.out" }
    );

    const sections = gsap.utils.toArray(".gsap-section");
    sections.forEach((sec: any) => {
      const title = sec.querySelector(".gsap-section-title");
      const cards = sec.querySelectorAll(".gsap-reveal-card");

      ScrollTrigger.create({
        trigger: sec,
        start: "top 85%",
        onEnter: () => {
          if (title) {
            gsap.fromTo(title,
              { opacity: 0, y: 24 },
              { opacity: 1, y: 0, duration: 0.7, ease: "power2.out" }
            );
          }
          if (cards.length) {
            gsap.fromTo(cards,
              { opacity: 0, y: 40, scale: 0.96 },
              { opacity: 1, y: 0, scale: 1, duration: 0.6, stagger: 0.08, ease: "power2.out" }
            );
          }
        },
        once: true
      });
    });

  }, { scope: container });

  return (
    <>
      <Nav />
      <div className="block w-full min-h-screen pixel-grid-bg text-slate-900">
        <main ref={container} className="relative w-full overflow-x-hidden pt-32 pb-24">

          {/* HERO SECTION */}
          <section className="relative w-full flex flex-col items-center justify-center text-center px-6 max-w-5xl mx-auto mb-24 pt-12">
            <div className="gsap-hero-title inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/20 bg-primary/6 text-primary text-xs md:text-sm font-bold tracking-widest uppercase mb-6 shadow-sm">
              <UserCheck size={14} /> The Leadership Team
            </div>
            <h1 className="gsap-hero-title text-5xl md:text-7xl font-black tracking-tighter mb-6 text-slate-900">
              Meet Our Leadership
            </h1>
            <p className="gsap-hero-subtitle text-lg md:text-xl text-slate-600 font-light max-w-2xl mx-auto">
              Passionate student leaders and faculty mentors driving innovation in AI and Machine Learning.
            </p>
          </section>

          {/* FACULTY SECTION */}
          <section className="gsap-section relative w-full max-w-7xl mx-auto px-6 mb-24">
            <div className="flex flex-col items-center mb-12">
              <div className="flex items-center gap-2 text-primary font-mono text-xs font-bold uppercase tracking-widest mb-2">
                <Shield size={14} /> Faculty Mentors
              </div>
              <h2 className="gsap-section-title text-4xl md:text-5xl font-extrabold text-center text-slate-900">
                Faculty Leadership
              </h2>
              <div className="w-20 h-1 bg-gradient-to-r from-primary to-cyan-400 mt-4 rounded-full" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {faculty.map((person) => (
                <PersonCard key={person.name} person={person} />
              ))}
            </div>
          </section>

          {/* CORE TEAM SECTION */}
          <section className="gsap-section relative w-full max-w-7xl mx-auto px-6 mb-16">
            <div className="flex flex-col items-center mb-12">
              <div className="flex items-center gap-2 text-primary font-mono text-xs font-bold uppercase tracking-widest mb-2">
                <Sparkles size={14} /> Student Executive Committee
              </div>
              <h2 className="gsap-section-title text-4xl md:text-5xl font-extrabold text-center text-slate-900">
                Core Team
              </h2>
              <div className="w-20 h-1 bg-gradient-to-r from-primary to-cyan-400 mt-4 rounded-full" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {team.map((person) => (
                <PersonCard key={person.name} person={person} />
              ))}
            </div>
          </section>

        </main>
      </div>
      <Footer />
    </>
  );
}
