import React, { useState } from "react";
import styled from "styled-components";
import { useAppSelector, useAppDispatch } from "../../store";
import { addNotification, setTheme, toggleTheme } from "../../store/slices/app";
import { resetForm } from "../../store/slices/contact";

const DebugPanel = styled.div<{ $isOpen: boolean }>`
  position: fixed;
  bottom: 1rem;
  left: 1rem;
  background: white;
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 1rem;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  max-width: 300px;
  font-size: 0.875rem;
  z-index: 999;
  transform: ${(props) =>
    props.$isOpen ? "translateY(0)" : "translateY(calc(100% - 40px))"};
  transition: transform 0.3s ease;

  @media (max-width: 768px) {
    display: none;
  }
`;

const ToggleButton = styled.button`
  position: absolute;
  top: -35px;
  right: 0;
  background: #2c3e50;
  color: white;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 4px 4px 0 0;
  cursor: pointer;
  font-size: 0.75rem;
`;

const DebugSection = styled.div`
  margin-bottom: 1rem;

  h4 {
    margin: 0 0 0.5rem 0;
    color: #2c3e50;
    font-size: 0.8rem;
  }
`;

const StateDisplay = styled.pre`
  background: #f8f9fa;
  padding: 0.5rem;
  border-radius: 4px;
  font-size: 0.7rem;
  overflow: auto;
  max-height: 100px;
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;

  button {
    padding: 0.25rem 0.5rem;
    font-size: 0.75rem;
    border: 1px solid #ddd;
    background: white;
    border-radius: 3px;
    cursor: pointer;

    &:hover {
      background: #f8f9fa;
    }
  }
`;

const ReduxDevTools: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const dispatch = useAppDispatch();

  const contactState = useAppSelector((state) => state.contact);
  const navigationState = useAppSelector((state) => state.navigation);
  const appState = useAppSelector((state) => state.app);

  const testNotifications = () => {
    dispatch(
      addNotification({
        type: "success",
        message: "Test success notification!",
        duration: 3000,
      })
    );

    setTimeout(() => {
      dispatch(
        addNotification({
          type: "error",
          message: "Test error notification!",
          duration: 3000,
        })
      );
    }, 1000);
  };

  return (
    <DebugPanel $isOpen={isOpen}>
      <ToggleButton onClick={() => setIsOpen(!isOpen)}>
        Redux Debug {isOpen ? "▼" : "▲"}
      </ToggleButton>

      {isOpen && (
        <>
          <DebugSection>
            <h4>Contact State</h4>
            <StateDisplay>{JSON.stringify(contactState, null, 2)}</StateDisplay>
          </DebugSection>

          <DebugSection>
            <h4>Navigation State</h4>
            <StateDisplay>
              {JSON.stringify(navigationState, null, 2)}
            </StateDisplay>
          </DebugSection>

          <DebugSection>
            <h4>App State</h4>
            <StateDisplay>
              Theme: {appState.theme}
              <br />
              Notifications: {appState.notifications.length}
              <br />
              Loading: {appState.isLoading.toString()}
            </StateDisplay>
          </DebugSection>

          <DebugSection>
            <h4>Actions</h4>
            <ButtonGroup>
              <button onClick={() => dispatch(toggleTheme())}>
                Toggle Theme
              </button>
              <button onClick={() => dispatch(resetForm())}>Reset Form</button>
              <button onClick={testNotifications}>Test Notifications</button>
              <button onClick={() => dispatch(setTheme("dark"))}>
                Dark Theme
              </button>
              <button onClick={() => dispatch(setTheme("light"))}>
                Light Theme
              </button>
            </ButtonGroup>
          </DebugSection>
        </>
      )}
    </DebugPanel>
  );
};

export default ReduxDevTools;
