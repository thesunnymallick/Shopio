import React, { useEffect, useState } from "react";

// Round photo from the Google account. Without a photo, or when it can't be
// loaded, it shows "children", for example the first letter of the name.
function Avatar({ photo, className = "size-10", children }) {
  const [failed, setFailed] = useState(false);

  useEffect(() => setFailed(false), [photo]);

  if (!photo || failed) return children;
  return (
    <img
      src={photo}
      alt=""
      // Google often refuses its photos when it sees the name of the website
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`shrink-0 rounded-full object-cover ${className}`}
    />
  );
}

export default Avatar;
