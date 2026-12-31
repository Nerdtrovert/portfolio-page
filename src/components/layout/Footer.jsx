import { CONTACTS, FOOTER } from '@/data/projects';

export default function Footer() {
  const email = CONTACTS.find((c) => c.id === 'email');
  const github = CONTACTS.find((c) => c.id === 'github');
  const linkedin = CONTACTS.find((c) => c.id === 'linkedin');

  return (
    <footer>
      <p>{FOOTER.line1}</p>
      <p>
        Prajwal Navada G P &nbsp;·&nbsp;
        <a href={github.href} target="_blank" rel="noreferrer">{github.value}</a>
        &nbsp;·&nbsp;
        <a href={email.href}>{email.value}</a>
        &nbsp;·&nbsp;
        <a href={linkedin.href} target="_blank" rel="noreferrer">LinkedIn</a>
      </p>
      <p className="footer-spec" aria-label="Site revision">{FOOTER.spec}</p>
    </footer>
  );
}
