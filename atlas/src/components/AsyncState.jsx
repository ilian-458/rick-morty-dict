import Loader from './Loader/Loader';
import ErrorMessage from './ErrorMessage/ErrorMessage';

export default function AsyncState({ status, error, onRetry, skeletonCount, children }) {
  if (status === 'loading') return <Loader count={skeletonCount} />;
  if (status === 'error') return <ErrorMessage error={error} onRetry={onRetry} />;
  return children;
}
