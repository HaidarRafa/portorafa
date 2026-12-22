export const site = {
    name: 'Haidar Rafa Radinka',
    shortName: 'Haidar Rafa',
    initials: 'HR',
    role: 'Mahasiswa Teknik Informatika',
    semester: 5,
    campus: 'UIN Sunan Gunung Djati Bandung',
    campusShort: 'UIN SGD Bandung',
    email: 'haidarrafa08@gmail.com',
    description:
        'Portofolio Haidar Rafa Radinka, mahasiswa Teknik Informatika semester 5 di UIN Sunan Gunung Djati Bandung yang tertarik pada Data Science, Python, SQL, dan pengembangan web.',
} as const;

export const navItems = [
    { index: '01', label: 'Tentang', href: '#tentang' },
    { index: '02', label: 'Proyek', href: '#proyek' },
    { index: '03', label: 'Pengalaman', href: '#pengalaman' },
    { index: '04', label: 'Mata Kuliah', href: '#mata-kuliah' },
    { index: '05', label: 'Kontak', href: '#kontak' },
] as const;

export const contacts = [
    {
        label: 'Email',
        value: site.email,
        href: `mailto:${site.email}`,
        external: false,
    },
    {
        label: 'GitHub',
        value: 'HaidarRafa',
        href: 'https://github.com/HaidarRafa',
        external: true,
    },
    {
        label: 'Instagram',
        value: '@hdrzrafa',
        href: 'https://instagram.com/hdrzrafa',
        external: true,
    },
] as const;
