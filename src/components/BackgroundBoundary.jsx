import { Component } from 'react';

// The 3D background is decoration and loads separately: if that download fails, the page still renders.
export default class BackgroundBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}
