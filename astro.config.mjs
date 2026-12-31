   import { defineConfig } from 'astro/config';
   import starlight from '@astrojs/starlight';

   export default defineConfig({
    site: 'https://ELxRUDE.github.io',
     integrations: [
       starlight(
        {
         title: 'Net Driver Guías',
         logo: {
          src: './src/assets/net-driver-logo.png',
          alt: 'Net Driver Guías',
          replacesTitle: true,
         },
         customCss: ['./src/styles/custom.css'],
         components: {
            Head: './src/components/Head.astro',
            ThemeSelect: './src/components/ThemeSelect.astro',
         },
		 sidebar: [
           {
             label: 'Guías básicas',
             items: [{ autogenerate: { directory: 'guias-basicas' } }],
           },
           {
             label: 'Guías avanzadas',
             items: [{ autogenerate: { directory: 'guias-avanzadas' } }],
           },
         ],
       }),
     ],
   });