import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { crx, defineManifest } from '@crxjs/vite-plugin';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const manifest = defineManifest({
	manifest_version: 3,
	name: 'Purrlock',
	version: '1.0.0',
	description:
		'A browser extension that blocks distracting sites and replaces them with random cat-meme GIFs',
	permissions: ['storage', 'contextMenus', 'tabs', 'alarms'],
	host_permissions: ['<all_urls>'],
	background: {
		service_worker: 'src/background/service-worker.ts',
		type: 'module',
	},
	content_scripts: [
		{
			matches: ['<all_urls>'],
			js: ['src/content/content-script.tsx'],
			run_at: 'document_start',
			all_frames: false,
		},
	],
	action: {
		default_popup: 'src/popup/popup.html',
	},
});

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export default defineConfig({
	plugins: [react(), tailwindcss(), crx({ manifest })],
	resolve: {
		alias: {
			'@': resolve(__dirname, 'src'),
		},
	},
});
