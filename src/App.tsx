import { ClosingCTA } from './components/ClosingCTA';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { NeededRoles } from './components/NeededRoles';
import { ParticipationModes } from './components/ParticipationModes';
import { SignupForm } from './components/SignupForm';
import { WaysToHelp } from './components/WaysToHelp';

export default function App() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <Hero />
        <WaysToHelp />
        <NeededRoles />
        <ParticipationModes />
        <SignupForm />
        <ClosingCTA />
      </main>
      <Footer />
    </>
  );
}
