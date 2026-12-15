import { useState } from 'react';
import { FallbackUserIcon } from './Icons';

export default function AvatarImage({ src, alt }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="fallback">
        <FallbackUserIcon />
      </div>
    );
  }

  return <img src={src} alt={alt} onError={() => setFailed(true)} />;
}
