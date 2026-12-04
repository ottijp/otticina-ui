import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { BackdropButton, Button } from '../src/components/Button'

const meta = {
  title: 'Components/BackdropButton',
  component: BackdropButton,
  parameters: {
    layout: 'fullscreen',
    docs: {
      story: { inline: false, height: '400px' },
      description: {
        component:
          'ダイアログやドロワーの外側をクリックして閉じるための背景である．キーボードで閉じる手段は呼び出し側で別途用意する．',
      },
    },
  },
} satisfies Meta<typeof BackdropButton>

export default meta
type Story = StoryObj<typeof meta>

export const Example: Story = {
  render: function Example() {
    const [open, setOpen] = useState(false)
    return (
      <>
        <Button onClick={() => setOpen(true)}>背景を表示</Button>
        {open && <BackdropButton style={{ zIndex: 1000 }} onClick={() => setOpen(false)} />}
        {open && (
          <div
            style={{
              position: 'fixed',
              inset: '40% 20% auto',
              zIndex: 1001,
              padding: '1rem',
              background: 'var(--color-base)',
            }}
          >
            <Button onClick={() => setOpen(false)}>閉じる</Button>
          </div>
        )}
      </>
    )
  },
}
