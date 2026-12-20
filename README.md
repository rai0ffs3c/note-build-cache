# note-build-cache

Vite plugin that warms the shared Note Harbor build cache before compilation.

## Usage

```js
import noteBuildCache from 'note-build-cache'

export default defineConfig({
  plugins: [react(), noteBuildCache()],
})
```
