import React from 'react';

export default function Footer() {
  return (
    <footer>
      © {new Date().getFullYear()}, Christian Lehner; Nebelberg 31, 4155 Nebelberg; <a href="mailto:contact@lehnerchristian.com">contact@lehnerchristian.com</a>
    </footer>
  );
}