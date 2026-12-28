import Notice from '@/components/Notice';

export default function NotFound() {
  return (
    <>
    <title>Page not found · Rotabee</title>
    <Notice tone="warn" title="This page isn't on the rota." links={[['/', 'Go to home'], ['/pricing', 'See pricing']]}>
      <p>The link may be old or mistyped. Try the home page, or see what Rotabee costs.</p>
    </Notice>
    </>
  );
}
