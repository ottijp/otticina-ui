import type { Meta, StoryObj } from '@storybook/react-vite'
import { TextInput } from '../src/components/TextInput'

const meta = {
  title: 'Components/TextInput',
  component: TextInput,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'ラベル付きのテキスト入力欄である．フォーカス時や値があるときにラベルが上へ移動する．プレースホルダーはフォーカス時に表示される．',
      },
    },
  },
  args: {
    label: '名前',
    type: 'text',
    placeholder: '名前を入力',
    fullWidth: false,
    disabled: false,
  },
  argTypes: {
    type: {
      control: 'select',
      options: ['text', 'search', 'url', 'email', 'tel', 'password'],
    },
  },
} satisfies Meta<typeof TextInput>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {}
export const WithValue: Story = { args: { defaultValue: '牧瀬紅莉栖' } }
export const Email: Story = {
  args: { type: 'email', label: 'メールアドレス', placeholder: 'example@example.com' },
}
export const Password: Story = {
  args: { type: 'password', label: 'パスワード', placeholder: 'パスワードを入力' },
}
export const Disabled: Story = { args: { disabled: true } }
export const FullWidth: Story = { args: { fullWidth: true }, parameters: { layout: 'padded' } }
