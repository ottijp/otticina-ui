import type { Meta, StoryObj } from '@storybook/react-vite'
import { useArgs } from 'storybook/preview-api'
import { CheckBox } from '../src/components/CheckBox'

const meta = {
  title: 'Components/CheckBox',
  component: CheckBox,
  render: function Render(args) {
    const [, updateArgs] = useArgs()
    return (
      <CheckBox
        {...args}
        onChange={(event) => {
          args.onChange?.(event)
          updateArgs({ checked: event.currentTarget.checked, indeterminate: false })
        }}
      />
    )
  },
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'ラベル付きのチェックボックスである．indeterminateは一部選択などの中間状態を表す．操作時にはブラウザが中間状態を解除するため，必要に応じて呼び出し側で更新する．',
      },
    },
  },
  args: { label: '同意する', checked: false, disabled: false, indeterminate: false },
  argTypes: { checked: { control: 'boolean' } },
} satisfies Meta<typeof CheckBox>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {}
export const Checked: Story = { args: { checked: true } }
export const Indeterminate: Story = { args: { indeterminate: true } }
export const Disabled: Story = { args: { disabled: true } }
export const DisabledChecked: Story = { args: { disabled: true, checked: true } }
export const DisabledIndeterminate: Story = { args: { disabled: true, indeterminate: true } }
