import type { APIRoute } from 'astro';

export const prerender = false;

export const GET: APIRoute = () => new Response(null, {
  status: 410,
  headers: {
    'Cache-Control': 'no-store',
    Link: '<https://www.weather.go.kr/neng/forecast/short-term.do>; rel="alternate"',
  },
});
