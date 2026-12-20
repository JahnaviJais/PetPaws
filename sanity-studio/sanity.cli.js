import {defineCliConfig} from 'sanity/cli'

export default defineCliConfig({
  api: {
    projectId: 'n2ycmuih',
    dataset: 'production'
  },
  deployment: {
    appId: 'f8d6jvgc7mksip564qoxg8ky',
    autoUpdates: true,
  },
})
