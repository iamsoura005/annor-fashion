"use client";

import { motion } from "framer-motion";
import styles from "./page.module.css";

// Components
import Hero from "@/components/Hero";
import SocialProof from "@/components/SocialProof";
import ProblemSolution from "@/components/ProblemSolution";
import Benefits from "@/components/Benefits";
import HowItWorks from "@/components/HowItWorks";
import VisualStory from "@/components/VisualStory";
import PricingContext from "@/components/PricingContext";
import Faq from "@/components/Faq";
import FinalCta from "@/components/FinalCta";

export default function Home() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: [0.19, 1, 0.22, 1] }}
      className={styles.pageContainer}
    >
      <Hero />
      <SocialProof />
      <VisualStory />
      <ProblemSolution />
      <HowItWorks />
      <Benefits />
      <PricingContext />
      <Faq />
      <FinalCta />
    </motion.div>
  );
}
