import { render } from 'solid-js/web'
import { Link, RouterProvider, createRouter } from '@tanstack/solid-router'
import { routeTree } from './routeTree.gen'
import {QueryClient, QueryClientProvider} from '@tanstack/solid-query'

export const queryClient = new QueryClient();

const router = createRouter({
  routeTree,
  defaultPreload: 'intent',
  defaultPreloadStaleTime: 0,
  scrollRestoration: true,
	context: {
		queryClient
	}
})

declare module '@tanstack/solid-router' {
  interface Register {
    router: typeof router
  }
}

const rootElement = document.getElementById('app')!

function App () {
  return (
    <>
      <QueryClientProvider client={queryClient}><RouterProvider router={router} /></QueryClientProvider>
    </>
  )
}

if (!rootElement.innerHTML) {
  render(() => <App></App>, rootElement)
}

