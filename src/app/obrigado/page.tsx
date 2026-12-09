import Link from "next/link";
import { getClient } from "@/clients";
import { Icon } from "@/core/components/Icon";
import { NetaffiliationPixel } from "@/core/components/NetaffiliationPixel";

const config = getClient();

export const metadata = {
  title: config.thankYou.seoTitle,
  robots: { index: false, follow: false },
};

export default function ThankYouPage() {
  const t = config.thankYou;
  return (
    <section className="thanks">
      <div className="container thanks-inner">
        <div className="thanks-card" role="status">
          <span className="tick tick-lg">
            <Icon name="check" size={26} />
          </span>
          <span className="pill">{t.badge}</span>
          <h1>{t.title}</h1>
          <p className="thanks-text">{t.text}</p>
          <Link href={t.back.href} className="btn btn-primary btn-sm">
            {t.back.label}
            <Icon name="arrow" size={16} />
          </Link>
        </div>

        <div className="thanks-steps">
          <h2>{t.stepsTitle}</h2>
          <ol className="steps thanks-steps-list">
            {t.steps.map((st, i) => (
              <li key={st.title} className="step">
                <div className="step-head">
                  <span className="step-num">{i + 1}</span>
                  <span className="step-icon">
                    <Icon name={st.icon} size={30} />
                  </span>
                </div>
                <h4>{st.title}</h4>
                <p>{st.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
      <NetaffiliationPixel />
    </section>
  );
}
