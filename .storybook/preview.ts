import type { Preview } from '@storybook/react-vite'
import '../src/styles/tokens.css'
import '../src/styles/base.css'
import './preview.css'

const preview: Preview = {
  tags: ['autodocs'],
  parameters: {
    backgrounds: { options: { otticina: { name: 'Otticina', value: 'var(--color-base)' } } },
    docs: { toc: true },
  },
  initialGlobals: { backgrounds: { value: 'otticina' } },
}

export default preview
