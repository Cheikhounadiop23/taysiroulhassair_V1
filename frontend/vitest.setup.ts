// Préparation globale des tests frontend. Charge les assertions adaptées au DOM avant l’évaluation des fichiers de test.

import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach } from 'vitest';

// With globals disabled, Testing Library cannot register this itself, and
// every render would stack into the same document.
afterEach(cleanup);
