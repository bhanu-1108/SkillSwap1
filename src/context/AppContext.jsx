import { createContext, useContext, useMemo, useState } from "react";

const AppContext = createContext(null);

const featuredSkills = [
  { name: "Python", learners: 128, color: "from-teal-400/20 to-cyan-400/20" },
  { name: "Guitar", learners: 84, color: "from-coral-400/20 to-orange-300/20" },
  { name: "Spoken English", learners: 97, color: "from-gold-400/20 to-yellow-200/10" },
  { name: "UI Design", learners: 61, color: "from-violet-400/20 to-fuchsia-300/20" },
];

const nearbyMembers = [
  {
    name: "Aarav",
    distance: "1.2 km",
    teaches: "JavaScript",
    wants: "Public Speaking",
    rating: 4.9,
  },
  {
    name: "Mira",
    distance: "2.8 km",
    teaches: "Guitar",
    wants: "Figma",
    rating: 4.8,
  },
  {
    name: "Kabir",
    distance: "3.4 km",
    teaches: "Photography",
    wants: "Python",
    rating: 4.7,
  },
];

const platformStats = [
  { label: "Active skill swaps", value: "4.8k+" },
  { label: "Credits exchanged", value: "12.4k" },
  { label: "Hyperlocal circles", value: "96" },
];

export function AppProvider({ children }) {
  const [wallet, setWallet] = useState(14);
  const [profile] = useState({
    name: "Riya Mehta",
    city: "New Delhi",
    skillsOffered: ["UI Design", "Branding", "Canva"],
    skillsWanted: ["Spanish", "Guitar"],
  });

  const value = useMemo(
    () => ({
      wallet,
      setWallet,
      profile,
      featuredSkills,
      nearbyMembers,
      platformStats,
    }),
    [wallet, profile]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext() {
  const context = useContext(AppContext);

  if (!context) {
    throw new Error("useAppContext must be used within AppProvider");
  }

  return context;
}
