import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  docsSidebar: [
    {
      type: 'category',
      label: 'Atoms',
      items: ['atoms/button', 'atoms/text-input'],
    },
    {
      type: 'category',
      label: 'Molecules',
      items: ['molecules/card'],
    },
    {
      type: 'category',
      label: 'Organisms',
      items: ['organisms/header'],
    },
  ],
};

export default sidebars;
