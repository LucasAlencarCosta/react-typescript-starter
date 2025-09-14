import React, { useEffect } from "react";
import styled from "styled-components";
import { useAppDispatch, useAppSelector } from "../../store";
import { removeNotification } from "../../store/slices/app";

const NotificationContainer = styled.div`
  position: fixed;
  top: 1rem;
  right: 1rem;
  z-index: 1000;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  max-width: 400px;
`;

const NotificationItem = styled.div<{
  $type: "success" | "error" | "warning" | "info";
}>`
  padding: 1rem;
  border-radius: 4px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  animation: slideIn 0.3s ease-out;

  background-color: ${(props) => {
    switch (props.$type) {
      case "success":
        return "#d4edda";
      case "error":
        return "#f8d7da";
      case "warning":
        return "#fff3cd";
      case "info":
        return "#d1ecf1";
      default:
        return "#f8f9fa";
    }
  }};

  border-left: 4px solid
    ${(props) => {
      switch (props.$type) {
        case "success":
          return "#28a745";
        case "error":
          return "#dc3545";
        case "warning":
          return "#ffc107";
        case "info":
          return "#17a2b8";
        default:
          return "#6c757d";
      }
    }};

  color: ${(props) => {
    switch (props.$type) {
      case "success":
        return "#155724";
      case "error":
        return "#721c24";
      case "warning":
        return "#856404";
      case "info":
        return "#0c5460";
      default:
        return "#495057";
    }
  }};

  @keyframes slideIn {
    from {
      opacity: 0;
      transform: translateX(100%);
    }
    to {
      opacity: 1;
      transform: translateX(0);
    }
  }
`;

const CloseButton = styled.button`
  background: none;
  border: none;
  font-size: 1.2rem;
  cursor: pointer;
  padding: 0;
  margin-left: 0.5rem;
  color: inherit;
  opacity: 0.7;

  &:hover {
    opacity: 1;
  }
`;

const NotificationMessage = styled.div`
  flex: 1;
  font-size: 0.9rem;
  line-height: 1.4;
`;

const NotificationSystem: React.FC = () => {
  const dispatch = useAppDispatch();
  const notifications = useAppSelector((state) => state.app.notifications);

  useEffect(() => {
    notifications.forEach((notification) => {
      if (notification.duration) {
        const timer = setTimeout(() => {
          dispatch(removeNotification(notification.id));
        }, notification.duration);

        return () => clearTimeout(timer);
      }
    });
  }, [notifications, dispatch]);

  const handleClose = (id: string) => {
    dispatch(removeNotification(id));
  };

  if (notifications.length === 0) {
    return null;
  }

  return (
    <NotificationContainer>
      {notifications.map((notification) => (
        <NotificationItem key={notification.id} $type={notification.type}>
          <NotificationMessage>{notification.message}</NotificationMessage>
          <CloseButton onClick={() => handleClose(notification.id)}>
            ×
          </CloseButton>
        </NotificationItem>
      ))}
    </NotificationContainer>
  );
};

export default NotificationSystem;
