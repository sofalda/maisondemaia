export interface Project {
    id: string;
    title: string | { en: string; fr: string; es: string };
    category: 'events' | 'floral' | 'interior';
    description?: {
        en: string;
        fr: string;
        es: string;
    };
    location?: string | { en: string; fr: string; es: string };
    credit?: { en: string; fr: string; es: string };
    images: string[];
}

// Photos from Maia's iCloud albums (originals kept in project files: maia-photos/).
export const projects: Project[] = [
    {
        id: 'indian-party-malibu',
        title: "Indian Garden Party",
        category: 'events',
        location: "Malibu",
        credit: { en: "In collaboration with Fire and Creme", fr: "En collaboration avec Fire and Creme", es: "En colaboración con Fire and Creme" },
        images: [
            '/projects/indian-party-malibu/04.jpg',
            '/projects/indian-party-malibu/01.jpg',
            '/projects/indian-party-malibu/02.jpg',
            '/projects/indian-party-malibu/03.jpg',
            '/projects/indian-party-malibu/05.jpg'
        ]
    },
    {
        id: 'christmas-tablescapes',
        title: "Christmas Spirit",
        category: 'events',
        location: "Barcelona",
        images: [
            '/projects/christmas-tablescapes/06.jpg',
            '/projects/christmas-tablescapes/01.jpg',
            '/projects/christmas-tablescapes/02.jpg',
            '/projects/christmas-tablescapes/03.jpg',
            '/projects/christmas-tablescapes/04.jpg',
            '/projects/christmas-tablescapes/05.jpg',
            '/projects/christmas-tablescapes/07.jpg',
            '/projects/christmas-tablescapes/08.jpg',
            '/projects/christmas-tablescapes/09.jpg',
            '/projects/christmas-tablescapes/10.jpg',
            '/projects/christmas-tablescapes/11.jpg',
            '/projects/christmas-tablescapes/12.jpg',
            '/projects/christmas-tablescapes/13.jpg',
            '/projects/christmas-tablescapes/14.jpg',
            '/projects/christmas-tablescapes/15.jpg',
            '/projects/christmas-tablescapes/16.jpg'
        ]
    },
    {
        id: 'mexican-night',
        title: "Mexican Night",
        category: 'events',
        location: "Palm Springs",
        images: [
            '/projects/mexican-night/02.jpg',
            '/projects/mexican-night/01.jpg',
            '/projects/mexican-night/03.jpg',
            '/projects/mexican-night/04.jpg',
            '/projects/mexican-night/05.jpg',
            '/projects/mexican-night/06.jpg',
            '/projects/mexican-night/07.jpg',
            '/projects/mexican-night/08.jpg'
        ]
    },
    {
        id: 'bapteme-de-lou',
        title: { en: "Lou's Christening", fr: "Baptême de Lou", es: "Bautizo de Lou" },
        category: 'events',
        location: "Los Angeles",
        images: [
            '/projects/bapteme-de-lou/01.jpg',
            '/projects/bapteme-de-lou/02.jpg',
            '/projects/bapteme-de-lou/03.jpg',
            '/projects/bapteme-de-lou/04.jpg',
            '/projects/bapteme-de-lou/05.jpg',
            '/projects/bapteme-de-lou/06.jpg'
        ]
    },
    {
        id: 'dans-les-marais',
        title: { en: "Salt Marsh Dinner", fr: "Dîner dans les marais", es: "Cena en las marismas" },
        category: 'events',
        location: "Noirmoutier",
        images: [
            '/projects/dans-les-marais/01.jpg',
            '/projects/dans-les-marais/02.jpg',
            '/projects/dans-les-marais/03.jpg',
            '/projects/dans-les-marais/04.jpg',
            '/projects/dans-les-marais/05.jpg',
            '/projects/dans-les-marais/06.jpg',
            '/projects/dans-les-marais/07.jpg'
        ]
    },
    {
        id: 'summer-party',
        title: "Summer Party",
        category: 'events',
        location: "Santa Monica",
        images: [
            '/projects/summer-party/09.jpg',
            '/projects/summer-party/01.jpg',
            '/projects/summer-party/02.jpg',
            '/projects/summer-party/03.jpg',
            '/projects/summer-party/04.jpg',
            '/projects/summer-party/05.jpg',
            '/projects/summer-party/06.jpg',
            '/projects/summer-party/07.jpg',
            '/projects/summer-party/08.jpg'
        ]
    },
    {
        id: 'todos-santos',
        title: "Seaside Dinner",
        category: 'events',
        location: "Todos Santos",
        images: [
            '/projects/todos-santos/03.jpg',
            '/projects/todos-santos/01.jpg',
            '/projects/todos-santos/02.jpg',
            '/projects/todos-santos/04.jpg',
            '/projects/todos-santos/05.jpg'
        ]
    },
    {
        id: 'valentines',
        title: "Valentine's Party",
        category: 'events',
        location: "Barcelona",
        images: [
            '/projects/valentines/10.jpg',
            '/projects/valentines/01.jpg',
            '/projects/valentines/02.jpg',
            '/projects/valentines/03.jpg',
            '/projects/valentines/04.jpg',
            '/projects/valentines/05.jpg',
            '/projects/valentines/06.jpg',
            '/projects/valentines/07.jpg',
            '/projects/valentines/08.jpg',
            '/projects/valentines/09.jpg',
            '/projects/valentines/11.jpg'
        ]
    },
    {
        id: 'coachella',
        title: "Coachella Pool Party",
        category: 'events',
        location: "Barcelona",
        images: [
            '/projects/coachella/05.jpg',
            '/projects/coachella/01.jpg',
            '/projects/coachella/02.jpg',
            '/projects/coachella/03.jpg',
            '/projects/coachella/04.jpg',
            '/projects/coachella/06.jpg',
            '/projects/coachella/07.jpg',
            '/projects/coachella/08.jpg'
        ]
    },
    {
        id: 'fall-dinner',
        title: "Fall Dinner Party",
        category: 'events',
        location: { en: "Burgundy", fr: "Bourgogne", es: "Borgoña" },
        images: [
            '/projects/fall-dinner/03.jpg',
            '/projects/fall-dinner/01.jpg',
            '/projects/fall-dinner/02.jpg',
            '/projects/fall-dinner/04.jpg'
        ]
    },
    {
        id: '60th-birthday',
        title: { en: "60th Birthday", fr: "60e anniversaire", es: "60.º cumpleaños" },
        category: 'events',
        location: "Santa Barbara",
        images: [
            '/projects/60th-birthday/01.jpg',
            '/projects/60th-birthday/02.jpg',
            '/projects/60th-birthday/03.jpg',
            '/projects/60th-birthday/04.jpg',
            '/projects/60th-birthday/05.jpg'
        ]
    },
    {
        id: 'biarritz-house',
        title: "Family Home",
        category: 'interior',
        location: "Biarritz",
        images: [
            '/projects/biarritz-house/01.jpg',
            '/projects/biarritz-house/02.jpg',
            '/projects/biarritz-house/03.jpg',
            '/projects/biarritz-house/04.jpg',
            '/projects/biarritz-house/05.jpg',
            '/projects/biarritz-house/06.jpg',
            '/projects/biarritz-house/07.jpg'
        ]
    },
    {
        id: 'los-angeles-home',
        title: "Family Home",
        category: 'interior',
        location: "Los Angeles",
        images: [
            '/projects/los-angeles-home/04.jpg',
            '/projects/los-angeles-home/01.jpg',
            '/projects/los-angeles-home/02.jpg',
            '/projects/los-angeles-home/03.jpg',
            '/projects/los-angeles-home/05.jpg',
            '/projects/los-angeles-home/06.jpg',
            '/projects/los-angeles-home/07.jpg',
            '/projects/los-angeles-home/08.jpg',
            '/projects/los-angeles-home/09.jpg',
            '/projects/los-angeles-home/10.jpg',
            '/projects/los-angeles-home/11.jpg',
            '/projects/los-angeles-home/12.jpg',
            '/projects/los-angeles-home/13.jpg',
            '/projects/los-angeles-home/14.jpg'
        ]
    },
    {
        id: 'floral-arrangements',
        title: { en: "Bouquets", fr: "Bouquets", es: "Ramos" },
        category: 'floral',
        images: [
            '/projects/floral-arrangements/09.jpg',
            '/projects/floral-arrangements/01.jpg',
            '/projects/floral-arrangements/02.jpg',
            '/projects/floral-arrangements/03.jpg',
            '/projects/floral-arrangements/04.jpg',
            '/projects/floral-arrangements/05.jpg',
            '/projects/floral-arrangements/06.jpg',
            '/projects/floral-arrangements/07.jpg',
            '/projects/floral-arrangements/08.jpg',
            '/projects/floral-arrangements/10.jpg'
        ]
    },
    {
        id: 'floral-events',
        title: { en: "Events", fr: "Événements", es: "Eventos" },
        category: 'floral',
        images: [
            '/projects/coachella/07.jpg',
            '/projects/christmas-tablescapes/07.jpg',
            '/projects/christmas-tablescapes/08.jpg',
            '/projects/valentines/07.jpg',
            '/projects/valentines/08.jpg',
            '/projects/coachella/01.jpg',
            '/projects/fall-dinner/02.jpg',
            '/projects/60th-birthday/02.jpg',
            '/projects/60th-birthday/04.jpg'
        ]
    }
];

export const serviceCategories: { id: string; slug: string; image: string; flat?: boolean }[] = [
    {
        id: 'events',
        slug: 'events',
        image: '/home/events.jpg'
    },
    {
        id: 'interior',
        slug: 'interior',
        image: '/projects/los-angeles-home/04.jpg'
    },
    {
        id: 'floral',
        slug: 'floral',
        image: '/home/floral.jpg'
    }
];
