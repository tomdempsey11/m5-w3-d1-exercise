import React, { useState } from 'react';
import OAuth2Login from '../../../src/OAuth2Login';
import ErrorAlert from './ErrorAlert';
import {
  authorizationUrl,
  clientId,
  redirectUri,
} from './settings-implicit';

export default function ImplicitGrantExample() {
  const [accessToken, setAccessToken] = useState(null);
  const [error, setError] = useState(null);

  // Clear any previous error when a new success comes in
  const onSuccess = ({ access_token: token }) => {
    setError(null);          // <-- clears "'access_token' not found..." from last try
    setAccessToken(token);
  };

  // Optional: clear token and set a new error on failure
  const onFailure = (err) => {
    setAccessToken(null);
    setError(err);
  };

  return (
    <div className="column">
      {error && <ErrorAlert error={error} />}
      <OAuth2Login
        authorizationUrl={authorizationUrl}
        clientId={clientId}
        redirectUri={redirectUri}
        responseType="token"
        buttonText="Implicit grant login"
        onSuccess={onSuccess}
        onFailure={onFailure}
      />
      {accessToken && <p>Access token: {accessToken}</p>}
    </div>
  );
}

