// Vérifie la forme et les branches de génération de clé via des implémentations contrôlées de l’API aléatoire du navigateur.

import { afterEach, describe, expect, it, vi } from 'vitest';
import { createIdempotencyKey } from './idempotency';

const UUID_V4 = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;

describe('createIdempotencyKey', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('uses the native generator when the browser has one', () => {
    const randomUUID = vi.fn(() => '11111111-2222-4333-8444-555555555555');
    vi.stubGlobal('crypto', { randomUUID });

    expect(createIdempotencyKey()).toBe('11111111-2222-4333-8444-555555555555');
    expect(randomUUID).toHaveBeenCalledOnce();
  });

  it('falls back to random bytes and still sets the version and variant bits', () => {
    // Every byte 0xff, so the version nibble and variant bits are only
    // correct if the function actually masks them.
    vi.stubGlobal('crypto', {
      getRandomValues: (target: Uint8Array) => target.fill(0xff),
    });

    const key = createIdempotencyKey();

    expect(key).toMatch(UUID_V4);
    expect(key[14]).toBe('4');
    expect('89ab').toContain(key[19]);
  });

  it('refuses to invent a key without a secure random source', () => {
    vi.stubGlobal('crypto', {});

    expect(() => createIdempotencyKey()).toThrow(/secure random source/i);
  });

  it('does not repeat itself', () => {
    const keys = new Set(Array.from({ length: 200 }, () => createIdempotencyKey()));

    expect(keys.size).toBe(200);
  });
});
