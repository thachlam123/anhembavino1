import React from 'react';

type ErrorBoundaryState = { hasError: boolean };

export default class ErrorBoundary extends React.Component<React.PropsWithChildren, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: Error) {
    console.error('3D experience failed:', error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="canvas-fallback">
          <h2>Không gian 3D đang cần tải lại</h2>
          <p>Trình duyệt gặp lỗi WebGL. Hãy tải lại trang hoặc dùng Chrome/Edge phiên bản mới.</p>
        </div>
      );
    }

    return this.props.children;
  }
}
