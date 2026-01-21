export default function debounce<T extends (...args: any[]) => any>(
  func: T, 
  wait: number
) {
  let timeoutId: ReturnType<typeof setTimeout> | null = null
  let lastArgs: Parameters<T> | null = null
  let lastThis: ThisParameterType<T> | null = null

  function debounced(this: ThisParameterType<T>, args: Parameters<T>): void {
    lastArgs = args
    lastThis = this

    if (timeoutId !== null) {
      clearTimeout(timeoutId)
    }

    timeoutId = setTimeout(() => {
      func.apply(this, args)
      timeoutId = null
    }, wait)
  }

  debounced.clear = () => {
    if (timeoutId !== null) {
      clearTimeout(timeoutId)
      timeoutId = null
    }
  }

  debounced.flush = () => {
    if (timeoutId !== null) {
      debounced.clear()
      func.apply(lastThis, lastArgs)
    }
  }
  
}
