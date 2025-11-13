import React, { useState } from 'react';
import OAuth2Login from '../../../src/OAuth2Login';
import ErrorAlert from './ErrorAlert';
import {
  authorizationUrl,
  clientId,
  redirectUri,
  serverUrl
} from './settings-code';

export default function AuthorizationCodeExample() {
  const [accessToken, setAccessToken] = useState(null);
  const [error, setError] = useState(null);

  const onSuccess = ({ code }) => {
    // Clear old error + old token before new attempt
    setError(null);
    setAccessToken(null);

    return fetch(`${serverUrl}/github/token?code=${code}`)
      .then(res => res.json())
      .then(data => setAccessToken(data.access_token));
  };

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
        responseType="code"
        buttonText="Auth code login"
        onSuccess={onSuccess}
        onFailure={onFailure}
      />

      {accessToken && <p>Access token: {accessToken}</p>}
    </div>
  );
}
