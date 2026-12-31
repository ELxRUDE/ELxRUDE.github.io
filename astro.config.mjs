   import { defineConfig } from 'astro/config';
   import starlight from '@astrojs/starlight';

   export default defineConfig({
    site: 'https://ELxRUDE.github.io',
     integrations: [
       starlight(
        {
         title: 'Net Driver Guías',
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
           {
             label: 'Información extra',
             items: [{ autogenerate: { directory: 'informacion-extra' } }],
           },
         ],
       }),
     ],
   });