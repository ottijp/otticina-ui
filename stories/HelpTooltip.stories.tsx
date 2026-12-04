import type { Meta, StoryObj } from '@storybook/react-vite'
import { useArgs } from 'storybook/preview-api'
import { HelpTooltip } from '../src/components/HelpTooltip'

const meta = {
  title: 'Components/HelpTooltip',
  component: HelpTooltip,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          '補足説明をクリックで開閉する制御型コンポーネントである．isOpenとonOpenChangeを利用側で管理する．',
      },
    },
  },
  args: {
    children: 'ここに補足説明を表示する．',
    label: 'ヘルプを表示',
    isOpen: false,
    onOpenChange: () => {},
  },
  argTypes: { onOpenChange: { control: false } },
} satisfies Meta<typeof HelpTooltip>

export default meta
type Story = StoryObj<typeof meta>

export const Example: Story = {
  render: function Example(args) {
    const [, updateArgs] = useArgs()
    return <HelpTooltip {...args} onOpenChange={(isOpen) => updateArgs({ isOpen })} />
  },
}
