import React from 'react';

export default function ThreadGrid() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Vertical lines */}
      {[10, 25, 50, 75, 90].map((pos) => (
        <div
          key={`v-${pos}`}
          className="thread-line"
          style={{ left: `${pos}%` }}
        />
      ))}
      {/* Horizontal lines */}
      {[20, 40, 60, 80].map((pos) => (
        <div
          key={`h-${pos}`}
          className="thread-line-h"
          style={{ top: `${pos}%` }}
        />
      ))}
    </div>
  );
}