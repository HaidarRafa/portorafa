import type { ImageMetadata } from 'astro';
import daftarTugas from '../assets/projects/daftar-tugas.jpg';
import hirafaLibrary from '../assets/projects/hirafa-library.jpg';
import katalogGame from '../assets/projects/katalog-game.jpg';

export interface Project {
    id: string;
    index: string;
    title: string;
    description: string;
    tags: string[];
    demoUrl: string;
    image: ImageMetadata;
    imageAlt: string;
}

export const projects: Project[] = [
    {
        id: 'hirafa-library',
        index: '01',
        title: 'Hirafa Library',
        description:
            'Perpustakaan digital untuk menjelajahi koleksi, menyimpan catatan, dan mengelola bacaan dari Open Library.',
        tags: ['React', 'Vite', 'Open Library API'],
        demoUrl: 'https://tugas8.hirafa.web.id',
        image: hirafaLibrary,
        imageAlt:
            'Tangkapan layar halaman Beranda Hirafa Library bertema krem dengan statistik koleksi dan navigasi utama.',
    },
    {
        id: 'katalog-game',
        index: '02',
        title: 'Katalog Game',
        description:
            'Katalog untuk menjelajahi, mencari, dan menyimpan game PC serta mobile favorit.',
        tags: ['React', 'Vite'],
        demoUrl: 'https://tugas7.hirafa.web.id',
        image: katalogGame,
        imageAlt:
            'Tangkapan layar halaman Katalog Game bertema krem dengan header, hero, tombol ganti tema, dan filter pencarian.',
    },
    {
        id: 'daftar-tugas',
        index: '03',
        title: 'Daftar Tugas Kuliah',
        description: 'Panel sederhana untuk mengelola daftar tugas dan tenggat kuliah.',
        tags: ['TypeScript', 'Vite'],
        demoUrl: 'https://tugas6.hirafa.web.id',
        image: daftarTugas,
        imageAlt:
            'Tangkapan layar halaman Daftar Tugas Kuliah bertema krem dengan tombol ganti tema, formulir tambah tugas, dan catatan teknologi.',
    },
];
