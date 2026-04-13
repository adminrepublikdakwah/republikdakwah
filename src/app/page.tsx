import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Profil from "@/components/Profil";
import Program from "@/components/Program";
import Media from "@/components/Media";
import Articles from "@/components/Articles";
import Gallery from "@/components/Gallery";
import Kontak from "@/components/Kontak";
import BottomNav from "@/components/BottomNav";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Profil />
        <Program />
        <Media />
        <Articles />
        <Gallery />
        <Kontak />
      </main>
      <Footer />
      <BottomNav />
    </>
  );
}
