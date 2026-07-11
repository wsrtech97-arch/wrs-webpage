import Header from "../../components/Header";
import Footer from "../../components/Footer";
import WhatsAppButton from "../../components/WhatsAppButton";
import Link from "next/link";
import { founder } from "../../lib/founder";

export const metadata = {
  title: `${founder.name} | WSR TECH`,
  description: founder.role,
};

export default function PerfilPage() {
  const { fullProfile } = founder;

  return (
    <>
      <Header />

      <section className="page-hero">
        <div className="container">
          <div className="eyebrow">Equipo</div>
          <h1>{founder.name}</h1>
          <p className="page-hero-sub">{founder.role}</p>
        </div>
      </section>

      <section className="profile-section">
        <div className="container profile-layout">
          <div className="founder-photo profile-photo">
            {founder.photo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={founder.photo} alt={founder.name} />
            ) : null}
          </div>

          <div>
            <p className="profile-intro">{fullProfile.intro}</p>

            <h3 className="profile-subheading">Especialidades</h3>
            <ul className="founder-highlights">
              {fullProfile.specialties.map((s) => (
                <li key={s}>
                  <span className="dot" aria-hidden="true" />
                  {s}
                </li>
              ))}
            </ul>

            <h3 className="profile-subheading">Trayectoria</h3>
            <div className="trajectory-list">
              {fullProfile.trajectory.map((t) => (
                <div className="trajectory-item" key={t.title}>
                  <h4>{t.title}</h4>
                  <p>{t.desc}</p>
                </div>
              ))}
            </div>

            <div className="founder-stats profile-stats">
              {founder.stats.map((s) => (
                <div className="founder-stat" key={s.label}>
                  <span className="founder-stat-value">{s.value}</span>
                  <span className="founder-stat-label">{s.label}</span>
                </div>
              ))}
            </div>

            <Link href="/#contacto" className="btn">
              Contactar
            </Link>
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </>
  );
}
