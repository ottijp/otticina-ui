import type { Meta, StoryObj } from '@storybook/react-vite'
import { Controls, Description, Primary, Title } from '@storybook/addon-docs/blocks'
import { Save } from 'lucide-react'
import { ActionTooltip } from '../src/components/ActionTooltip'
import { Button } from '../src/components/Button'

type ActionTooltipStoryArgs = { 'data-tooltip': string }

const meta = {
  title: 'Components/ActionTooltip',
  component: ActionTooltip,
  parameters: {
    layout: 'centered',
    docs: {
      page: () => (
        <>
          <Title />
          <Description />
          <Primary />
          <Controls />
        </>
      ),
      description: {
        component:
          'アプリ内に一つ配置し，data-tooltipを持つ要素へのポインター操作やフォーカスに応じて説明を表示する．アイコンのみのボタンには別途aria-labelを指定する．',
      },
    },
  },
  args: { 'data-tooltip': '変更を保存する' },
  argTypes: { 'data-tooltip': { control: 'text' } },
  render: (args) => (
    <>
      <ActionTooltip />
      <Button icon={Save} data-tooltip={args['data-tooltip']}>
        保存
      </Button>
    </>
  ),
} satisfies Meta<ActionTooltipStoryArgs>

export default meta
type Story = StoryObj<typeof meta>

export const Example: Story = {}
