import React from 'react';

import PropTypes from 'prop-types';

import './button.css';

/** Primary UI component for user interaction */

import './button.css';

export const Button = ({ label, onClick }) => {
  return <button className="custom-btn" onClick={onClick}>{label}</button>;
};
   