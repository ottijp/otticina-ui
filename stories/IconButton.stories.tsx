import type { Meta, StoryObj } from '@storybook/react-vite'
import { X } from 'lucide-react'
import { IconButton, type IconButtonProps } from '../src/components/Button'
import { iconOptions, iconsByName } from './icons'

type IconButtonStoryProps = IconButtonProps & { iconName: string }

const meta = {
  title: 'Components/IconButton',
  component: IconButton,
  render: ({ iconName, ...props }) => (
    <IconButton {...props} icon={iconsByName.get(iconName) ?? X} />
  ),
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'アイコンのみを表示するボタンである．iconにはLucideのコンポーネントを渡す．カタログでは名前を選択する．操作内容を伝えるaria-labelを必ず指定する．',
      },
    },
  },
  args: {
    'aria-label': '閉じる',
    icon: X,
    iconName: 'X',
    variant: 'primary',
    size: 'md',
    active: false,
    disabled: false,
    loading: false,
    outlined: false,
  },
  argTypes: {
    icon: { table: { disable: true } },
    iconName: {
      name: 'icon',
      control: 'select',
      options: iconOptions,
      table: { type: { summary: 'LucideIcon' } },
    },
  },
} satisfies Meta<IconButtonStoryProps>

export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {}
export const Disabled: Story = { args: { disabled: true } }
export const Loading: Story = { args: { loading: true, 'aria-label': '読み込み中' } }
export const Sizes: Story = {
  render: () => (
    <div className="otticina-catalog-row">
      <IconButton icon={X} size="sm" aria-label="閉じる" />
      <IconButton icon={X} size="md" aria-label="閉じる" />
      <IconButton icon={X} size="lg" aria-label="閉じる" />
    </div>
  ),
}
