"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import styled from "styled-components";
import { IPhoneX } from "react-device-frames"; // Updated import

const Container = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  background: #f0f0f0; // Adjust to your desired background color
`;

const AppContent = styled.div`
  // Add styles for your app content
`;

export default function Home() {
  const [input, setInput] = useState('');

  return (
    <Container>
      <IPhoneX>
        <AppContent>
          {/* Your content goes here */}
        </AppContent>
      </IPhoneX>
    </Container>
  );
}
