if (typeof window !== 'undefined') {
  class TestStorage {
    private data = new Map<string, string>()

    get length(): number {
      return this.data.size
    }

    clear(): void {
      this.data.clear()
    }

    getItem(key: string): string | null {
      return this.data.has(key) ? this.data.get(key)! : null
    }

    key(index: number): string | null {
      return Array.from(this.data.keys())[index] ?? null
    }

    removeItem(key: string): void {
      this.data.delete(key)
    }

    setItem(key: string, value: string): void {
      this.data.set(String(key), String(value))
    }
  }

  const local = new TestStorage()
  const session = new TestStorage()
  Object.defineProperty(window, 'Storage', { configurable: true, value: TestStorage })
  Object.defineProperty(window, 'localStorage', { configurable: true, value: local })
  Object.defineProperty(window, 'sessionStorage', { configurable: true, value: session })
  Object.defineProperty(globalThis, 'Storage', { configurable: true, value: TestStorage })
  Object.defineProperty(globalThis, 'localStorage', { configurable: true, value: local })
  Object.defineProperty(globalThis, 'sessionStorage', { configurable: true, value: session })
}
