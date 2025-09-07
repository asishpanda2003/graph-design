import React from 'react';

const ImageSecurityIssues = () => {
  return (
    <div>
      <h4 className="text-2xl font-semibold text-gray-800">2</h4>
      <p className="text-sm text-gray-500">Total images</p>
      <div className="mt-4 space-y-2">
        <div className="h-4 bg-red-600 rounded-lg" style={{ width: '80%' }}></div>
        <div className="h-4 bg-orange-500 rounded-lg" style={{ width: '60%' }}></div>
        <div className="h-4 bg-yellow-400 rounded-lg" style={{ width: '40%' }}></div>
      </div>
      <div className="mt-2 flex justify-between text-xs text-gray-600">
        <span>Critical (1)</span>
        <span>High (2)</span>
        <span>Medium (1)</span>
      </div>
    </div>
  );
};
export default ImageSecurityIssues;