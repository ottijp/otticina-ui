const colors = [
  'text',
  'text-shift',
  'base',
  'base-shift-subtle',
  'base-shift',
  'line',
  'accent',
  'accent-shift',
  'accent-shift-subtle',
  'accent-shift-strong',
  'danger',
  'overlay',
  'blue',
]
const spaces = ['2xs', 'xs', 'sm', 'md', 'lg', 'xl', '2xl', '3xl', '4xl']

export const Colors = () => (
  <div style={{ background: 'var(--color-base)', color: 'var(--color-text)', padding: '1rem' }}>
    {colors.map((color) => (
      <div
        key={color}
        style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.5rem' }}
      >
        <span
          style={{
            background: `var(--color-${color})`,
            border: '1px solid var(--color-line)',
            width: '3rem',
            height: '2rem',
          }}
        />
        <code>--color-{color}</code>
      </div>
    ))}
  </div>
)

export const Spacing = () => (
  <div style={{ background: 'var(--color-base)', color: 'var(--color-text)', padding: '1rem' }}>
    {spaces.map((space) => (
      <div
        key={space}
        style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.5rem' }}
      >
        <code style={{ width: '8rem' }}>--space-{space}</code>
        <span
          style={{
            background: 'var(--color-accent)',
            width: `var(--space-${space})`,
            height: '1rem',
          }}
        />
      </div>
    ))}
  </div>
)
const meta = {
  title: 'Foundations/Tokens',
  parameters: {
    layout: 'padded',
    docs: {
      page: () => (
        <>
          <Title />
          <Stories includePrimary />
        </>
      ),
    },
  },
} satisfies Meta
export default meta
import { Stories, Title } from '@storybook/addon-docs/blocks'
import type { Meta } from '@storybook/react-vite'
