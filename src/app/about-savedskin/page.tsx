import type { Metadata } from "next";
import AboutSavedSkin from "../../sections/AboutSavedSkin";

export const metadata: Metadata = {
  title: "SavedSkin | About",
  description: "More than correction, it’s care.",
};

export default function AboutSavedSkinPage() {
  return <AboutSavedSkin />;
}