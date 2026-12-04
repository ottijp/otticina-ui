import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button, type ButtonProps } from '../src/components/Button'
import { iconOptions, iconsByName } from './icons'

type ButtonStoryProps = ButtonProps & { iconName?: string }

const meta = {
  title: 'Components/Button',
  component: Button,
  render: ({ iconName, ...props }) => (
    <Button {...props} icon={iconName ? iconsByName.get(iconName) : undefined} />
  ),
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          '用途に応じた種類とサイズを持つボタンである．iconにはLucideのコンポーネントを渡す．カタログでは名前を選択する．activeは見た目のみを変更するため，切り替えボタンではaria-pressedも指定する．loading中は無効になり，aria-busyが付く．',
      },
    },
  },
  args: {
    children: '保存',
    iconName: '',
    variant: 'primary',
    size: 'md',
    active: false,
    disabled: false,
    fullWidth: false,
    loading: false,
    outlined: false,
  },
  argTypes: {
    icon: { table: { disable: true } },
    iconName: {
      name: 'icon',
      control: 'select',
      options: ['', ...iconOptions],
      table: { type: { summary: 'LucideIcon' } },
    },
  },
} satisfies Meta<ButtonStoryProps>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {}
export const WithIcon: Story = { args: { iconName: 'Save' } }
export const Primary: Story = { args: { variant: 'primary' } }
export const Secondary: Story = { args: { variant: 'secondary' } }
export const Ghost: Story = { args: { variant: 'ghost' } }
export const Danger: Story = { args: { variant: 'danger', children: '削除' } }
export const Outlined: Story = { args: { outlined: true } }
export const OutlinedVariants: Story = {
  render: () => (
    <div className="otticina-catalog-row">
      <Button outlined variant="primary">
        Primary
      </Button>
      <Button outlined variant="secondary">
        Secondary
      </Button>
      <Button outlined variant="ghost">
        Ghost
      </Button>
      <Button outlined variant="danger">
        Danger
      </Button>
      <Button outlined disabled>
        Disabled
      </Button>
    </div>
  ),
}
export const Disabled: Story = { args: { disabled: true } }
export const Loading: Story = { args: { iconName: 'Save', loading: true, children: '保存中' } }
export const TogglePressed: Story = {
  args: { active: true, 'aria-pressed': true, children: '選択中' },
}
export const FullWidth: Story = { args: { fullWidth: true }, parameters: { layout: 'padded' } }
export const Sizes: Story = {
  render: () => (
    <div className="otticina-catalog-row">
      <Button icon={iconsByName.get('Save')} size="sm">
        Small
      </Button>
      <Button icon={iconsByName.get('Save')} size="md">
        Medium
      </Button>
      <Button icon={iconsByName.get('Save')} size="lg">
        Large
      </Button>
    </div>
  ),
}
