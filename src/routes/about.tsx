import {createQuery, queryOptions} from '@tanstack/solid-query';
import { createFileRoute, Link } from '@tanstack/solid-router'
import {Show} from 'solid-js';

export const Route = createFileRoute('/about')({ component: About })

export const testQueryOptions = queryOptions({
	queryKey: ['about'],
	queryFn: async () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(['hello']);
      }, 1500);
    });
	},
	staleTime: 10 * 1000
});

function About() {

  const query = createQuery(() => testQueryOptions);

  return (
    <div>
	<nav>
        <Link to='/'>Home</Link>
        <Link to='/about'>About</Link>
      </nav>
      <Show when={query.data}>
        <div class="rectangle"></div>
      </Show>
    </div>
  )
}
