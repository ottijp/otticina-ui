# otticina-ui

Common styles and UI components for Otticina applications.

## install

At each application,

```sh
npm install 'github:ottijp/otticina-ui#semver:~X.Y.Z'
npm install lucide-react
```

## Usage

```tsx
import { Button, IconButton } from '@otticina/ui'
import { Save, X } from 'lucide-react'
import '@otticina/ui/tokens.css'
import '@otticina/ui/base.css'
import '@otticina/ui/components.css'

function Example() {
  return (
    <form>
      <Button type="submit" variant="primary" icon={Save}>
        Save
      </Button>
      <IconButton icon={X} aria-label="Close" />
    </form>
  )
}
```

## UI catalog

```sh
npm install
npm run dev
```

## dev

```sh
npm install
npm run build
npm pack --dry-run
```
