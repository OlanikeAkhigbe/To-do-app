import React from "react";
import ReactDOM from "react-dom/client";
import { Authenticator } from '@aws-amplify/ui-react';
import { Amplify } from "aws-amplify";
import awsconfig from "./aws-exports"; // <-- this is your Amplify config
import App from "./App";
import "./index.css";
import "@aws-amplify/ui-react/styles.css";

// Configure Amplify
Amplify.configure(awsconfig);

ReactDOM.createRoot(document.getElementById("root")!).render(
   
  <React.StrictMode>
    <Authenticator>
      <App />
    </Authenticator>
  </React.StrictMode>
);
