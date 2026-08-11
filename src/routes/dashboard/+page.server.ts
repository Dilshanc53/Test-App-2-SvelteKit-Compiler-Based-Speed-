import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
    // Artificial 1500ms delay to test Postflight's TTFB handling
    await new Promise(r => setTimeout(r, 1500));

    return {
        message: 'This data was loaded server-side after a 1.5s delay!',
        timestamp: new Date().toISOString()
    };
};
