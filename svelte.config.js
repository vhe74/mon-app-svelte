//import adapter from '@sveltejs/adapter-auto';

import adapter from '@sveltejs/adapter-static';
// npm install -D @sveltejs/adapter-static

/** @type {import('@sveltejs/kit').Config} */
const config = {
	kit: {
		// adapter-auto only supports some environments, see https://svelte.dev/docs/kit/adapter-auto for a list.
		// If your environment is not supported, or you settled on a specific environment, switch out the adapter.
		// See https://svelte.dev/docs/kit/adapters for more information about adapters.
		//adapter: adapter()
		adapter: adapter({
			// Configuration pour SPA
			pages: 'build',
			assets: 'build',
			fallback: 'index.html', // Important pour le routing côté client
			precompress: false,
			strict: true
		})
	}
};

export default config;
