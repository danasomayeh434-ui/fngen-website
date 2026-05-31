import { getTranslations } from 'next-intl/server';

function initials(name: string) {
  return name
    .replace(/^Dr\.\s*/, '')
    .split(' ')
    .map((w) => w[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

const avatarColors = [
  'from-[#064e3b] to-[#065f46]',
  'from-[#1e3a5f] to-[#2563eb]',
  'from-[#4c1d95] to-[#6d28d9]',
];

export default async function Team() {
  const t = await getTranslations('team');

  const members = [
    {
      name: t('member1_name'),
      role: t('member1_role'),
      email: t('member1_email'),
    },
    {
      name: t('member2_name'),
      role: t('member2_role'),
      email: t('member2_email'),
    },
    {
      name: t('member3_name'),
      role: t('member3_role'),
      email: t('member3_email'),
    },
  ];

  return (
    <section id="team" className="py-28 bg-[#ecfdf5]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-center gap-3 mb-16">
          <div className="w-10 h-10 bg-[#064e3b] rounded-xl flex items-center justify-center flex-shrink-0">
            <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
            </svg>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            {t('headline')}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {members.map(({ name, role, email }, i) => (
            <div
              key={email}
              className="bg-[#2563eb] rounded-2xl p-8 shadow-sm border border-blue-400 text-center flex flex-col items-center"
            >
              <div
                className={`w-20 h-20 bg-gradient-to-br ${avatarColors[i]} rounded-full flex items-center justify-center mb-5 shadow-md`}
              >
                <span className="text-xl font-bold text-white tracking-wide">
                  {initials(name)}
                </span>
              </div>

              <h3 className="text-lg font-bold text-white mb-0.5">{name}</h3>
              <p className="text-blue-100 font-medium text-sm mb-4">{role}</p>

              <a
                href={`mailto:${email}`}
                className="text-sm text-blue-100 hover:text-white transition-colors duration-150 break-all"
              >
                {email}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
