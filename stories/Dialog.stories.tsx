import { useRef, useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from '../src/components/Button'
import { Dialog, DialogActions, DialogActionsButton } from '../src/components/Dialog'

const meta = {
  title: 'Components/Dialog',
  component: Dialog,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          '表示中にマウントし，onCloseでアンマウントするダイアログである．Escapeまたは閉じるボタンで閉じる．closeOnBackdropを指定すると背景クリックでも閉じる．無効時は背景クリックに反応してダイアログが拡大して背景クリックで閉じられないことをフィードバックする．',
      },
    },
  },
  args: {
    title: '確認',
    closeOnBackdrop: false,
    size: 'standard',
    children: '変更を保存しますか？',
    onClose: () => {},
  },
  argTypes: { onClose: { control: false }, initialFocusRef: { control: false } },
} satisfies Meta<typeof Dialog>

export default meta
type Story = StoryObj<typeof meta>

export const Example: Story = {
  render: function Example(args) {
    const [open, setOpen] = useState(false)
    const cancelRef = useRef<HTMLButtonElement>(null)
    const close = () => {
      setOpen(false)
      args.onClose()
    }
    return (
      <>
        <Button onClick={() => setOpen(true)}>ダイアログを開く</Button>
        {open && (
          <Dialog {...args} onClose={close} initialFocusRef={cancelRef}>
            <p>{args.children}</p>
            <DialogActions>
              <DialogActionsButton ref={cancelRef} onClick={close}>
                キャンセル
              </DialogActionsButton>
              <DialogActionsButton variant="primary" onClick={close}>
                保存
              </DialogActionsButton>
            </DialogActions>
          </Dialog>
        )}
      </>
    )
  },
}
