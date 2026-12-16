import React from 'react';
import { BRAND_CONFIG } from '../config/brand';

export default function DeveloperCredit() {
  return (
    <div className="developer-credit-bar">
      <p className="developer-credit-text">
        <span className="developer-credit-prefix">{BRAND_CONFIG.developer.prefix}</span>
        <a
          href={BRAND_CONFIG.developer.url}
          target="_blank"
          rel="noopener noreferrer"
          className="developer-credit-link"
        >
          {BRAND_CONFIG.developer.name}
        </a>
      </p>
    </div>
  );
}
