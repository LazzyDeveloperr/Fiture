/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { LogoStrip } from './components/LogoStrip';
import { Features } from './components/Features';
import { Impact } from './components/Impact';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <LogoStrip />
      <Features />
      <Impact />
      <Footer />
    </div>
  );
}
